# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy==2.5.5", "pillow==13.0.0", "shapely==2.2.0"]
# ///
"""Draws assets/maps/<code>.svg and js/world.js from Natural Earth data. The app never uses this file.

    uv run tools/maps.py                  # every country in js/countries.js, and the world map
    uv run tools/maps.py Spain "San Marino"  # only the maps of these countries
    uv run tools/maps.py --world          # only the world map

The names and the neighbours come from js/countries.js, and the Spanish names from js/spanish.js. See specs/map/spec.md for the design.
Always look at the new maps: if a name is badly placed, set its position in SETTINGS.
"""

import json
import math
import random
import re
import sys
import tempfile
import urllib.request
from pathlib import Path

import numpy as np
import shapely
from PIL import ImageFont
from shapely.affinity import translate
from shapely.geometry import LineString, MultiPolygon, Point, box, shape
from shapely.ops import linemerge, unary_union

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "assets" / "maps"
WORLD_OUTPUT = ROOT / "js" / "world.js"
CACHE = Path(tempfile.gettempdir()) / "flageeks-natural-earth"

# A fixed commit, so the same script always draws the same maps.
SOURCE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/"
COUNTRIES_FILE = "ne_10m_admin_0_countries_ukr.geojson"  # Crimea in Ukraine, Kosovo in Serbia.
STANDARD_FILE = "ne_10m_admin_0_countries.geojson"  # Only for the Kosovo line, and for Abyei in Sudan.
PROVINCES_FILE = "ne_10m_admin_1_states_provinces.geojson"  # Only for the maps of peoples and religions.

# Names in js/countries.js that are different in Natural Earth.
NATURAL_EARTH_NAMES = {
    "Serbia": "Republic of Serbia",
    "Vatican City": "Vatican",
    "Bahamas": "The Bahamas",
    "United States": "United States of America",
    "Cape Verde": "Cabo Verde",
    "Eswatini": "eSwatini",
    "São Tomé and Príncipe": "São Tomé and Principe",
    "Tanzania": "United Republic of Tanzania",
    "Micronesia": "Federated States of Micronesia",
}

# Long names that take two lines.
TWO_LINES = {
    "Bosnia and Herzegovina": ["Bosnia and", "Herzegovina"],
    "North Macedonia": ["North", "Macedonia"],
    "United Kingdom": ["United", "Kingdom"],
    "Bosnia y Herzegovina": ["Bosnia y", "Herzegovina"],
    "Macedonia del Norte": ["Macedonia", "del Norte"],
    "Reino Unido": ["Reino", "Unido"],
    "Antigua and Barbuda": ["Antigua and", "Barbuda"],
    "Dominican Republic": ["Dominican", "Republic"],
    "Saint Kitts and Nevis": ["Saint Kitts", "and Nevis"],
    "Saint Vincent and the Grenadines": ["Saint Vincent and", "the Grenadines"],
    "Trinidad and Tobago": ["Trinidad", "and Tobago"],
    "United States": ["United", "States"],
    "Antigua y Barbuda": ["Antigua y", "Barbuda"],
    "República Dominicana": ["República", "Dominicana"],
    "San Cristóbal y Nieves": ["San Cristóbal", "y Nieves"],
    "San Vicente y las Granadinas": ["San Vicente y", "las Granadinas"],
    "Trinidad y Tobago": ["Trinidad", "y Tobago"],
    "Estados Unidos": ["Estados", "Unidos"],
    "Central African Republic": ["Central African", "Republic"],
    "Democratic Republic of the Congo": ["Democratic Republic", "of the Congo"],
    "Republic of the Congo": ["Republic of", "the Congo"],
    "Equatorial Guinea": ["Equatorial", "Guinea"],
    "Guinea-Bissau": ["Guinea-", "Bissau"],
    "Burkina Faso": ["Burkina", "Faso"],
    "South Sudan": ["South", "Sudan"],
    "Sierra Leone": ["Sierra", "Leone"],
    "Western Sahara": ["Western", "Sahara"],
    "São Tomé and Príncipe": ["São Tomé", "and Príncipe"],
    "República Centroafricana": ["República", "Centroafricana"],
    "República Democrática del Congo": ["República Democrática", "del Congo"],
    "República del Congo": ["República", "del Congo"],
    "Guinea Ecuatorial": ["Guinea", "Ecuatorial"],
    "Guinea-Bisáu": ["Guinea-", "Bisáu"],
    "Costa de Marfil": ["Costa de", "Marfil"],
    "Sudán del Sur": ["Sudán", "del Sur"],
    "Sierra Leona": ["Sierra", "Leona"],
    "Sáhara Occidental": ["Sáhara", "Occidental"],
    "Santo Tomé y Príncipe": ["Santo Tomé", "y Príncipe"],
    "East Timor": ["East", "Timor"],
    "North Korea": ["North", "Korea"],
    "Saudi Arabia": ["Saudi", "Arabia"],
    "South Korea": ["South", "Korea"],
    "United Arab Emirates": ["United Arab", "Emirates"],
    "Marshall Islands": ["Marshall", "Islands"],
    "New Zealand": ["New", "Zealand"],
    "Papua New Guinea": ["Papua", "New Guinea"],
    "Solomon Islands": ["Solomon", "Islands"],
    "Corea del Norte": ["Corea", "del Norte"],
    "Arabia Saudí": ["Arabia", "Saudí"],
    "Corea del Sur": ["Corea", "del Sur"],
    "Emiratos Árabes Unidos": ["Emiratos", "Árabes Unidos"],
    "Islas Marshall": ["Islas", "Marshall"],
    "Nueva Zelanda": ["Nueva", "Zelanda"],
    "Papúa Nueva Guinea": ["Papúa", "Nueva Guinea"],
    "Islas Salomón": ["Islas", "Salomón"],
}

# Adjustments for each country. All are optional. Positions are in map units (300 x 200).
#   fill:   part of the frame that the country can fill (0.6)
#   min:    smallest width of the frame, in km (240)
#   shift:  moves the country right and down, to make room for names
#   near:   how far an island can be and still count for the frame (0.35 of the country's size)
#   at:     centre of a name, when the automatic position isn't good
#   at_es:  the same for the Spanish names, where it has to be different. Both use the English name as key
#   font:   size of the names (1)
#   tol:    simplification of the outlines (0.3)
#   speck:  smallest island drawn in other countries (0.15)
#   reach:  degrees of the world around the country that are drawn, across and up (60 and 35)
#   dots:   radius of the dots that are drawn in the place of the country's smaller islands, so that they can be seen
#   stack:  puts every word of the names of territories on its own line
SETTINGS = {
    "Argentina": {"fill": 0.85, "shift": [0, 8], "at": {"Argentina": [140, 78], "Bolivia": [142, 11], "Brazil": [226, 34], "Chile": [80, 96], "Paraguay": [171, 31], "Uruguay": [219, 88]}},
    "Spain": {"at": {"Gibraltar": [50, 159], "Spain": [138, 94], "Andorra": [194, 43], "France": [200, 17], "Morocco": [122, 182], "Portugal": [44, 100]}},
    "Ghana": {"at": {"Ghana": [148, 98], "Burkina Faso": [136, 24], "Ivory Coast": [64, 108], "Togo": [187, 82]}},
    "Malta": {"min": 450, "at": {"Malta": [150, 122]}},
    "Iceland": {"min": 1500},
    "Cyprus": {"min": 700},
    "Russia": {"near": 0.2, "tol": 0.5, "speck": 1.5, "font": 0.8, "shift": [38, 0], "fill": 0.72, "at": {"Norway": [96, 33], "Finland": [30, 38], "Estonia": [30, 52], "Latvia": [30, 66], "Lithuania": [30, 94], "Poland": [30, 80], "Belarus": [30, 108], "Ukraine": [30, 122], "Georgia": [30, 136], "Azerbaijan": [36, 160]}},
    "Liechtenstein": {"min": 170, "at": {"Liechtenstein": [93, 92], "Switzerland": [70, 150]}},
    "Norway": {"near": 0.15, "fill": 0.75, "tol": 0.4},
    "Sweden": {"fill": 0.75},
    "Finland": {"fill": 0.7},
    "United Kingdom": {"fill": 0.8, "at": {"United Kingdom": [205, 80]}},
    "France": {"fill": 0.7, "at": {"Luxembourg": [248, 50], "Germany": [245, 24]}},
    "Germany": {"fill": 0.7},
    "Italy": {"fill": 0.8},
    "Greece": {"fill": 0.75},
    "Antigua and Barbuda": {"near": 1.5, "fill": 0.5, "at": {"Antigua and Barbuda": [205, 128]}},
    "Bahamas": {"near": 4, "fill": 0.8, "at": {"Bahamas": [185, 58]}},
    "Barbados": {"min": 420, "at": {"Barbados": [150, 128]}},
    "Brazil": {"at": {"French Guiana": [214, 54]}},
    "Suriname": {"stack": True},
    "Canada": {"fill": 0.85, "reach": (100, 45), "at": {"Greenland": [232, 34], "Canada": [112, 112]}},
    "Chile": {"fill": 0.85},
    "Dominica": {"min": 300, "at": {"Dominica": [192, 100]}},
    "Grenada": {"near": 1.5, "fill": 0.45, "at": {"Grenada": [178, 118]}},
    "Saint Kitts and Nevis": {"at": {"Saint Kitts and Nevis": [108, 128]}},
    "Saint Lucia": {"at": {"Saint Lucia": [198, 100]}},
    "Saint Vincent and the Grenadines": {"near": 2.5, "at": {"Saint Vincent and the Grenadines": [226, 70]}},
    "Trinidad and Tobago": {"at": {"Trinidad and Tobago": [215, 110]}},
    "United States": {"near": 0.9, "fill": 0.94},
    "Cape Verde": {"near": 6, "fill": 0.8, "at": {"Cape Verde": [128, 104]}},
    "Comoros": {"near": 3, "at": {"Comoros": [170, 62]}},
    "Democratic Republic of the Congo": {"at": {"Democratic Republic of the Congo": [160, 100], "Republic of the Congo": [66, 84]}, "at_es": {"Republic of the Congo": [54, 74]}},
    "Equatorial Guinea": {"near": 1.2, "fill": 0.7},
    "Mauritius": {"min": 200},
    "São Tomé and Príncipe": {"near": 5, "fill": 0.6, "at": {"São Tomé and Príncipe": [182, 128]}},
    "Seychelles": {"near": 2, "fill": 0.7, "at": {"Seychelles": [190, 140]}},
    "Indonesia": {"near": 1, "fill": 0.9},
    "Philippines": {"near": 1, "fill": 0.8},
    "Vanuatu": {"near": 5, "fill": 0.88, "at": {"Vanuatu": [96, 120]}},
    "Malaysia": {"near": 2, "fill": 0.75, "shift": [0, 10]},
    "Solomon Islands": {"near": 2.5, "fill": 0.85, "speck": 0.05, "at": {"Solomon Islands": [110, 135]}},
    "Tonga": {"near": 6, "fill": 0.85, "at": {"Tonga": [185, 110]}},
    "China": {"reach": (90, 45), "fill": 0.58, "shift": [22, 2], "font": 0.9, "at": {"Kazakhstan": [82, 50], "Kyrgyzstan": [36, 74], "Tajikistan": [33, 88], "Afghanistan": [36, 102], "Pakistan": [30, 118], "Nepal": [56, 158], "India": [84, 142], "Bhutan": [82, 172], "Myanmar": [112, 184]}},
    "Kiribati": {"near": 100, "fill": 0.86, "dots": 2.2, "tol": 0.2, "at": {"Kiribati": [150, 78]}},
    "Marshall Islands": {"near": 100, "fill": 0.8, "dots": 2.2, "tol": 0.2, "at": {"Marshall Islands": [215, 82]}},
    "Micronesia": {"near": 100, "fill": 0.86, "dots": 2.2, "tol": 0.2, "at": {"Micronesia": [95, 126]}},
    "Tuvalu": {"near": 100, "fill": 0.75, "dots": 2.2, "tol": 0.2, "at": {"Tuvalu": [108, 160]}},
    "Maldives": {"near": 100, "fill": 0.86, "dots": 1.5, "tol": 0.2, "min": 1200, "at": {"Maldives": [200, 100]}},
    "Palau": {"near": 100, "fill": 0.8, "dots": 2, "tol": 0.2, "at": {"Palau": [186, 62]}},
}

# Part of France in Natural Earth, so it is cut out of it.
FRENCH_GUIANA = box(-55, 1.5, -51, 6.5)

FRAME_WIDTH, FRAME_HEIGHT = 300, 200
EARTH_RADIUS = 6371  # km
NAME_SIZE = 13  # The largest size the page uses: .map in css/styles.css, on phones.
CIRCLE_RADIUS = 12
FONT = ImageFont.load_default(100)  # Only to estimate how wide the names are.


def download(file_name):
    """Downloads a file once, and returns its features."""
    path = CACHE / file_name
    if not path.exists():
        print("Downloading", file_name)
        CACHE.mkdir(parents=True, exist_ok=True)
        partial = path.with_suffix(".part")
        urllib.request.urlretrieve(SOURCE + file_name, partial)
        partial.replace(path)
    return json.loads(path.read_text(encoding="utf-8"))["features"]


def read_shapes(file_name):
    """Returns the shapes of a file by country name."""
    return {f["properties"]["ADMIN"]: shape(f["geometry"]).buffer(0) for f in download(file_name)}


def read_countries():
    """Returns {name: (code, neighbours)} from js/countries.js."""
    source = (ROOT / "js" / "countries.js").read_text(encoding="utf-8")
    entry = r'code: "(\w\w)", name: "([^"]+)".*?neighbours: (\[.*?\])'
    return {name: (code, json.loads(names)) for code, name, names in re.findall(entry, source, re.S)}


def read_territories():
    """Returns {name: {territory: its country}} from js/countries.js, for the maps that name territories."""
    source = (ROOT / "js" / "countries.js").read_text(encoding="utf-8")
    entries = re.findall(r'\n    code: "\w\w", name: "([^"]+)"(.*?)\n  \},', source, re.S)
    owners = {}
    for country, entry in entries:
        for territories in re.findall(r"\n    territories: \[(.*?)\n    \]", entry, re.S):
            owners |= {territory: country for territory in re.findall(r'name: "([^"]+)"', territories)}
    borders = {country: re.search(r"borderTerritories: (\[.*?\])", entry) for country, entry in entries}
    return {country: {t: owners[t] for t in json.loads(found[1])} for country, found in borders.items() if found}


def read_spanish_names():
    """Returns {English name: Spanish name} from js/spanish.js, only for the names that change."""
    source = (ROOT / "js" / "spanish.js").read_text(encoding="utf-8")
    names = re.search(r"name: \{(.*?)\}", source, re.S)[1]
    return dict(re.findall(r'"([^"]+)": "([^"]+)"', names))


def natural_earth_name(name):
    return NATURAL_EARTH_NAMES.get(name, name)


def polygons(shapes):
    return [p for p in getattr(shapes, "geoms", [shapes]) if p.geom_type == "Polygon" and not p.is_empty]


def projection(lon0, lat0):
    """Lambert azimuthal equal-area, centred on a point. Returns km, with y pointing down."""
    lon0, lat0 = math.radians(lon0), math.radians(lat0)

    def project(c):
        lon, lat = np.radians(c[:, 0]) - lon0, np.radians(c[:, 1])
        cosine = math.sin(lat0) * np.sin(lat) + math.cos(lat0) * np.cos(lat) * np.cos(lon)
        k = np.sqrt(2 / np.maximum(1 + cosine, 1e-9)) * EARTH_RADIUS
        y = math.cos(lat0) * np.sin(lat) - math.sin(lat0) * np.cos(lat) * np.cos(lon)
        return np.c_[k * np.cos(lat) * np.sin(lon), -k * y]

    return lambda shapes: shapely.transform(shapely.segmentize(shapes, 0.5), project)


def line_data(coords):
    return "M" + "L".join(f"{round(x, 1):g} {round(y, 1):g}" for x, y in coords)


def path_data(shapes):
    rings = [ring for p in polygons(shapes) for ring in [p.exterior, *p.interiors]]
    return "".join(line_data(ring.coords[:-1]) + "z" for ring in rings)


def name_lines(name):
    return TWO_LINES.get(name) or name.split("\n")


def name_size(name, em):
    lines = name_lines(name)
    return max(FONT.getlength(line) for line in lines) / 100 * em * 1.06, em * (len(lines) - 0.05)


def find_positions(name, area, is_country, is_small, country, neighbours, land, circle, em, fixed):
    """Lists the places where a name can go, best first, with a cost for each one."""
    width, height = name_size(name, em)
    largest = max(polygons(area), key=lambda p: p.area)
    target = largest.representative_point()
    if fixed:
        xs, ys = [fixed[0]], [fixed[1]]
    else:
        xs = np.arange(4 + width / 2, FRAME_WIDTH - 4 - width / 2 + 0.1, 4)
        ys = np.arange(4 + height / 2, FRAME_HEIGHT - 4 - height / 2 + 0.1, 4)
    positions = []
    for x in xs:
        for y in ys:
            label = box(x - width / 2, y - height / 2, x + width / 2, y + height / 2)
            distance = label.distance(largest)
            if distance > 60 and not fixed:
                continue
            # The parts of the name that are over each kind of area.
            on_own = label.intersection(area).area / label.area
            on_country = 0 if is_country else label.intersection(country).area / label.area
            on_neighbours = label.intersection(neighbours).area / label.area - (0 if is_country else on_own)
            on_land = label.intersection(land).area / label.area
            cost = (1 - on_own) * 10 + on_neighbours * 18 + on_land * 5 + on_country * 45 + distance * 0.35
            if circle and label.intersects(circle):
                cost += 8
            pointer = None
            is_inside = on_own > 0.5 or (is_country and not is_small and on_own > 0.35)
            if not is_inside and (not is_country or largest.area < 60):
                if largest.intersection(label).area / largest.area > 0.25:
                    cost += 25  # It would hide the place that it names.
                is_beside = distance < 3 and largest.area > 150 and on_neighbours < 0.05 and on_country < 0.05
                if not is_beside and not (is_country and is_small):
                    start = label.boundary.interpolate(label.boundary.project(target))
                    pointer = LineString([start, target])
                    if pointer.length < 3 and largest.area < 20:
                        cost += 20
                    crossed = 0 if is_country else pointer.intersection(country).length
                    cost += 4 + pointer.length * 0.12 + crossed * 0.5
            cost += abs(x - area.centroid.x) * 0.02 + abs(y - area.centroid.y) * 0.03
            over = {"own": on_own, "country": on_country, "neighbour": on_neighbours, "land": on_land}
            positions.append((cost, x, y, label, pointer, over))
    positions.sort(key=lambda position: position[0])
    return positions[:350]


def clash(a, b):
    """The extra cost of two names that get in each other's way."""
    (_, _, _, label_a, pointer_a, _), (_, _, _, label_b, pointer_b, _) = a, b
    cost = 100 if label_a.buffer(1.2).intersects(label_b) else 0
    if pointer_a is not None and pointer_a.intersects(label_b):
        cost += 40
    if pointer_b is not None and pointer_b.intersects(label_a):
        cost += 40
    if pointer_a is not None and pointer_b is not None and pointer_a.intersects(pointer_b):
        cost += 30
    return cost


def place_names(positions):
    """Places the names one by one, in many different orders, and keeps the best result."""
    best_cost, best = math.inf, None
    shuffler = random.Random(1)
    for attempt in range(150):
        order = list(positions)
        shuffler.shuffle(order)
        if attempt == 0:
            order.sort(key=lambda name: positions[name][0][0], reverse=True)
        placed, total = {}, 0
        for name in order:
            lowest, choice = math.inf, None
            for position in positions[name]:
                if position[0] >= lowest:
                    break
                cost = position[0] + sum(clash(position, other) for other in placed.values())
                if cost < lowest:
                    lowest, choice = cost, position
            placed[name] = choice
            total += lowest
            if total >= best_cost:
                break
        else:
            best_cost, best = total, placed
    return best


def draw_name(name, position, is_country, is_territory, em, font):
    _, x, y, _, _, over = position
    on_itself = is_country and over["own"] > 0.35
    if on_itself:
        behind = "country"
    else:
        neighbour = over["neighbour"] + (0 if is_country or is_territory else over["own"])
        areas = {"neighbour": neighbour, "land": over["land"], "sea": 1 - sum(over.values())}
        behind = max(areas, key=areas.get)
    colour = "--on-accent" if on_itself else "--text"
    lines = name_lines(name)
    baseline = y + em * 0.33 - em * 0.5 * (len(lines) - 1)
    content = lines[0] + "".join(f' <tspan x="{x:.1f}" dy="1em">{line}</tspan>' for line in lines[1:])
    weight = ' font-weight="700"' if is_country else ""
    size = f' font-size="{font * 100:g}%"' if font != 1 else ""
    return (
        f'    <text x="{x:.1f}" y="{baseline:.1f}" text-anchor="middle" fill="var({colour})" '
        f'stroke="var(--map-{behind})" stroke-width="2.5" stroke-linejoin="round" '
        f'paint-order="stroke"{weight}{size}>{content}</text>'
    )


def add_dots(area, radius):
    """Draws a dot in the place of every island that is smaller than it."""
    smallest = math.pi * radius**2
    return unary_union([p if p.area > smallest else p.representative_point().buffer(radius, 4) for p in polygons(area)])


def nearby(lon, lat, reach=(60, 35)):
    """The part of the world that can be in a frame, in one or two boxes when it crosses the 180th meridian."""
    across, up = reach
    bottom, top = max(-89, lat - up), min(89, lat + up)
    boxes = [box(max(-180, lon - across + turn), bottom, min(180, lon + across + turn), top) for turn in (-360, 0, 360) if -180 < lon + across + turn and lon - across + turn < 180]
    return unary_union(boxes)


def make_frame(name, world, settings):
    """Chooses the projection and the frame around the main territory of a country."""
    parts = polygons(world[natural_earth_name(name)])
    main = max(parts, key=lambda p: p.area)
    is_russia = name == "Russia"  # It crosses the 180th meridian.
    lon, lat = (95, 62) if is_russia else (main.centroid.x, main.centroid.y)
    project = projection(lon, lat)
    main = project(main)
    size = math.hypot(main.bounds[2] - main.bounds[0], main.bounds[3] - main.bounds[1])
    parts = [p for p in map(project, parts) if p.distance(main) < settings.get("near", 0.35) * size]
    left, top, right, bottom = unary_union([p.envelope for p in parts]).bounds
    width, height = right - left, bottom - top
    fill = settings.get("fill", 0.6)
    scale = FRAME_WIDTH / max(width / fill, height / fill * 1.5, settings.get("min", 240))
    shift_x, shift_y = settings.get("shift", (0, 0))
    centre_x, centre_y = (left + right) / 2 - shift_x / scale, (top + bottom) / 2 - shift_y / scale

    def to_frame(shapes):
        middle = [FRAME_WIDTH / 2, FRAME_HEIGHT / 2]
        return shapely.transform(project(shapes), lambda c: (c - [centre_x, centre_y]) * scale + middle)

    return lon, lat, project, to_frame, scale, (width, height), (shift_x, shift_y)


def draw_map(name, neighbour_names, territories, world, kosovo_line, spanish_names):
    settings = SETTINGS.get(name, {})
    if "French Guiana" in territories:
        world = world | {"French Guiana": world["France"].intersection(FRENCH_GUIANA), "France": world["France"].difference(FRENCH_GUIANA)}
    tolerance = settings.get("tol", 0.3)
    font = settings.get("font", 1)
    em = NAME_SIZE * font
    own_key = natural_earth_name(name)
    neighbour_keys = {natural_earth_name(n): n for n in neighbour_names}
    for key in [own_key, *neighbour_keys, *territories]:
        if key not in world:
            sys.exit(f"{key} isn't in Natural Earth. Add its name there to NATURAL_EARTH_NAMES.")

    lon, lat, project, to_frame, scale, (width, height), (shift_x, shift_y) = make_frame(name, world, settings)
    is_russia = name == "Russia"

    # Cut, simplify and clean every country that is in the frame.
    if is_russia:
        region = box(-180, 5, 180, 89)
    else:
        region = nearby(lon, lat, settings.get("reach", (60, 35)))
    frame = box(-2, -2, FRAME_WIDTH + 2, FRAME_HEIGHT + 2)  # A little more, to hide the cut edges.
    visible = {}
    for key, area in world.items():
        area = area if key == own_key else area.intersection(region)
        if area.is_empty:
            continue
        area = to_frame(area).buffer(0)
        if key == own_key and is_russia:
            area = area.buffer(0.15).buffer(-0.15)  # Join the two halves.
        if key == own_key and "dots" in settings:
            area = add_dots(area, settings["dots"])
        area = area.intersection(frame)
        if area.is_empty:
            continue
        is_named = key == own_key or key in neighbour_keys or key in territories
        smallest = 0.15 if is_named else settings.get("speck", 0.15)
        kept = [p for p in polygons(area.simplify(tolerance)) if p.area > smallest]
        if not kept and is_named:
            kept = polygons(area)
        if kept:
            visible[key] = MultiPolygon(kept).buffer(0)
    missing = [n for key, n in (neighbour_keys | {t: t for t in territories}).items() if key not in visible]
    if missing:
        sys.exit(f"{name}: {', '.join(missing)} can't be seen. Change its SETTINGS.")

    country = visible[own_key]
    neighbours = unary_union([MultiPolygon(), *(visible[key] for key in neighbour_keys)])
    land = unary_union([MultiPolygon(), *(a for k, a in visible.items() if k != own_key and k not in neighbour_keys)])
    circle_x, circle_y = FRAME_WIDTH / 2 + shift_x, FRAME_HEIGHT / 2 + shift_y
    is_small = max(width, height) * scale < CIRCLE_RADIUS
    circle = Point(circle_x, circle_y).buffer(CIRCLE_RADIUS) if is_small else None

    # Place the names, separately in each language.
    inner = box(0, 0, FRAME_WIDTH, FRAME_HEIGHT)
    areas = {name: country, **{n: visible[key] for key, n in neighbour_keys.items()}, **{t: visible[t] for t in territories}}

    def draw_names(language, translations, fixed):
        positions = place_names({
            n: find_positions(
                translations.get(n, n), area.intersection(inner), n == name, is_small or "dots" in settings,
                country, neighbours, land, circle, em, fixed.get(n),
            )
            for n, area in areas.items()
        })
        group = [f'  <g id="names-{language}">']
        for position in positions.values():
            if position[4] is not None:
                (x1, y1), (x2, y2) = position[4].coords
                data = f"M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}"
                group.append(f'    <path stroke="var(--text)" stroke-width=".8" d="{data}"/>')
        group += [draw_name(translations.get(n, n), p, n == name, n in territories, em, font) for n, p in positions.items()]
        return [*group, "  </g>"]

    # Write the file.
    def draw_area(kind, belongs):
        data = "".join(path_data(area) for key, area in visible.items() if belongs(key))
        style = f'fill="var(--map-{kind})" stroke="var(--map-line)" stroke-width=".7" stroke-linejoin="round"'
        return [f'    <path class="{kind}" {style} d="{data}"/>'] if data else []

    svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">', '  <g id="map">']
    svg += draw_area("land", lambda key: key != own_key and key not in neighbour_keys)
    svg += draw_area("neighbour", lambda key: key in neighbour_keys)
    svg += draw_area("country", lambda key: key == own_key)
    if kosovo_line.intersects(region):
        line = to_frame(kosovo_line).simplify(tolerance).intersection(frame)
        if line.length > 8:
            colour = "--on-accent" if name == "Serbia" else "--map-line"
            pieces = [p for p in getattr(line, "geoms", [line]) if p.geom_type == "LineString"]
            data = "".join(line_data(p.coords) for p in pieces)
            svg.append(f'    <path class="disputed" fill="none" stroke="var({colour})" stroke-dasharray="3 2" d="{data}"/>')
    if is_small:
        svg.append(
            f'    <circle cx="{circle_x:g}" cy="{circle_y:g}" r="{CIRCLE_RADIUS}" fill="none" '
            'stroke="var(--map-country)" stroke-width="2.5"/>'
        )
    svg.append("  </g>")
    fixed = settings.get("at", {})

    def with_country(translations):
        """Adds the names of the territories, with their country in brackets on the last line."""
        labels = {}
        for territory, owner in territories.items():
            label = translations.get(territory, territory)
            labels[territory] = f"{label.replace(' ', chr(10)) if settings.get('stack') else label}\n({translations.get(owner, owner)})"
        return translations | labels

    svg += draw_names("en", with_country({}), fixed)
    svg += draw_names("es", with_country(spanish_names), fixed | settings.get("at_es", {}))
    return "\n".join([*svg, "</svg>", ""])


# The maps of peoples by language: see specs/peoples/spec.md. For each country, the areas that don't
# have colour 0: (colours, regions). One colour is solid; two or three are stripes, in that order.
# A region is a Natural Earth admin 1 name of the country, "region:<name>" for its region field,
# or "Kosovo", "Crimea" or "Aland".
LANGUAGE_AREAS = {
    "Spain": [
        ((1,), ["region:País Vasco"]),
        ((2,), ["region:Cataluña", "region:Valenciana", "region:Islas Baleares"]),
        ((3,), ["region:Galicia"]),
        ((0, 1), ["region:Foral de Navarra"]),
    ],
    "Argentina": [((1,), ["Chaco"]), ((2,), ["Corrientes"])],
    "Austria": [((0, 1), ["Kärnten"]), ((0, 2), ["Burgenland"])],
    "Belgium": [  # Each area takes what the ones above it left, so Liege comes before the rest of Wallonia.
        ((1, 2), ["Liege"]),
        ((1,), ["region:Walloon"]),
        ((0, 1), ["region:Capital Region"]),
    ],
    "Croatia": [((0, 1), ["Istarska"]), ((0, 2), ["Osjecko-Baranjska", "Vukovarsko-Srijemska"])],
    "Finland": [((1,), ["Aland"]), ((0, 1), ["Uusimaa", "Finland Proper", "Ostrobothnia"]), ((0, 2), ["Lapland"])],
    "Germany": [((0, 1), ["Sachsen", "Brandenburg"]), ((0, 2), ["Schleswig-Holstein"])],
    "Italy": [((1,), ["Aoste"]), ((2, 3), ["Bozen"]), ((0, 4), ["Trieste", "Gorizia", "Udine"])],
    "Moldova": [
        ((1,), ["Comrat"]),
        ((0, 2), ["Transnistria", "Stîngă Nistrului", "Camenca", "Grigoriopol", "Bender"]),
    ],
    "Montenegro": [((0, 1), ["Ulcinj", "Bar", "Podgorica", "Rožaje"])],
    "Netherlands": [((1,), ["Friesland"])],
    "North Macedonia": [((0, 1), ["Centar župa", "Karbinci", "Konče", "Plasnica", "Vasilevo", "Šuto Orizari"])],
    "Norway": [((0, 1), ["Finnmark", "Troms"])],
    "Poland": [((0, 1), ["Opole", "Silesian"]), ((0, 2), ["Pomeranian"]), ((0, 3), ["Podlachian"])],
    "Russia": [
        ((1,), ["Tatarstan"]),
        ((2,), ["Bashkortostan"]),
        ((3,), ["Chechnya"]),
        ((4,), ["Chuvash"]),
        ((5,), ["Sakha (Yakutia)"]),
        ((6,), ["Dagestan"]),
        ((7,), [
            "Adygey", "Buryat", "Gorno-Altay", "Ingush", "Kabardin-Balkar", "Kalmyk", "Karachay-Cherkess",
            "Khakass", "Komi", "Mariy-El", "Mordovia", "North Ossetia", "Tuva", "Udmurt",
        ]),
    ],
    "Serbia": [
        ((0, 1), [
            "Severno-Backi", "Zapadno-Backi", "Južno-Backi", "Severno-Banatski", "Srednje-Banatski",
            "Južno-Banatski", "Sremski",
        ]),
        ((0, 2), ["Pcinjski", "Jablanicki", "Raški", "Zlatiborski", "Pirotski"]),
        ((0, 3), ["Kosovo"]),
    ],
    "Slovenia": [
        ((0, 1), ["Koper", "Izola", "Piran"]),
        ((0, 2), ["Lendava", "Dobrovnik", "Hodoš", "Moravske Toplice", "Šalovci"]),
    ],
    "Switzerland": [
        ((1,), ["Vaud", "Genève", "Neuchâtel", "Jura"]),
        ((2,), ["Ticino"]),
        ((0, 1), ["Bern", "Fribourg", "Valais"]),
        ((0, 3, 2), ["Graubünden"]),
    ],
    "Ukraine": [((0, 1), ["Crimea"])],
    "United Kingdom": [
        ((1,), ["region:West Wales and the Valleys", "region:East Wales"]),
        ((2,), ["region:Eastern", "region:South Western", "region:North Eastern", "region:Highlands and Islands"]),
        ((3,), ["region:Northern Ireland"]),
    ],
    "Brazil": [((1,), ["Amazonas", "Roraima"])],
    "Canada": [((1,), ["Northwest Territories"]), ((2,), ["Nunavut"])],
    "Chile": [((0, 1), ["La Araucanía"])],
    "Nicaragua": [((0, 1), ["Atlántico Norte", "Atlántico Sur"])],
    "United States": [((1,), ["Hawaii"]), ((2,), ["Alaska"]), ((3,), ["South Dakota"])],
    "Ethiopia": [((1,), ["Oromiya"]), ((2,), ["Somali"]), ((3,), ["Tigray"]), ((4,), ["Afar"]), ((1, 5), ["Harari People"]), ((0, 1), ["Dire Dawa"])],
    "China": [
        ((0, 1), ["Xinjiang"]),
        ((0, 2), ["Xizang"]),
        ((0, 3), ["Inner Mongol"]),
        ((0, 4), ["Guangxi"]),
    ],
    "Georgia": [
        ((0, 1), ["Abkhazia"]),
    ],
    "India": [
        ((1,), ["West Bengal", "Tripura"]),
        ((2,), ["Andhra Pradesh", "Telangana"]),
        ((3,), ["Maharashtra"]),
        ((4,), ["Tamil Nadu", "Puducherry"]),
        ((5,), ["Karnataka"]),
        ((6,), ["Gujarat", "Dadra and Nagar Haveli and Daman and Diu"]),
        ((7,), ["Kerala", "Lakshadweep", "Odisha", "Punjab", "Chandigarh", "Assam", "Goa", "Jammu and Kashmir", "Ladakh", "Sikkim", "Arunachal Pradesh", "Nagaland", "Manipur", "Mizoram", "Meghalaya"]),
    ],
    "Iraq": [
        ((1, 0), ["region:Kurdistan"]),
    ],
    "Malaysia": [
        ((0, 1), ["Sarawak"]),
    ],
    "Pakistan": [
        ((0, 1), ["Sind"]),
    ],
    "Uzbekistan": [
        ((0, 1), ["Karakalpakstan"]),
    ],
    "Micronesia": [
        ((1,), ["Kosrae"]),
        ((2,), ["Pohnpei"]),
        ((3,), ["Yap"]),
    ],
}
# Names of countries in Natural Earth admin 1, where they are different.
PROVINCE_COUNTRIES = {"Guinea-Bissau": "Guinea Bissau", "North Macedonia": "Macedonia"}
# The frame of each map: the country map's, but the country fills more of it. Changes per country.
PEOPLES_SETTINGS = {
    "Spain": {"fill": 0.9, "shift": [4, 0]},
    "Russia": {"fill": 0.95, "shift": [0, 0], "tol": 0.6, "speck": 1},
}
CANARIES = box(2, 150, 104, 198)  # The box of the Canary Islands, only on the map of Spain.
STRIPE = 3  # Width of the stripes.
AREA_STYLE = 'stroke="var(--map-line)" stroke-width=".7" stroke-linejoin="round"'


def read_provinces():
    """Returns {country: [(name, region, shape)]} from Natural Earth admin 1."""
    provinces = {}
    for f in download(PROVINCES_FILE):
        p = f["properties"]
        provinces.setdefault(p["admin"], []).append((p["name"], p["region"] or "", shape(f["geometry"]).buffer(0)))
    return provinces


def stripes(area, colours, width=STRIPE):
    """Diagonal bands over an area: {colour: shape}, without the first colour, which fills the area.

    A colour that is there twice in a row has bands twice as wide.
    """
    left, top, right, bottom = area.bounds
    height = bottom - top + 2
    bands = {}
    for index, x in enumerate(np.arange(left - width, right + height + width, width)):
        colour = colours[index % len(colours)]
        if colour != colours[0]:
            band = shapely.Polygon([(x, top - 1), (x + width, top - 1), (x + width - height, bottom + 1), (x - height, bottom + 1)])
            bands.setdefault(colour, []).append(band)
    return {colour: unary_union(b).intersection(area) for colour, b in bands.items()}


def cut_areas(name, world, provinces, kosovo, parts, rest_key):
    """Cuts a country, as it is on the maps of peoples and religions, into parts: [(key, regions)].

    Returns [(key, shape)] in the frame, with what the parts leave as rest_key, the other land, and whether the
    Canary Islands are in their box.
    """
    settings = SETTINGS.get(name, {})
    frame_settings = {"near": settings.get("near", 0.35), "min": 0, "fill": 0.9} | PEOPLES_SETTINGS.get(name, {})
    tolerance = frame_settings.get("tol", max(settings.get("tol", 0.3), 0.4))
    land_speck = max(settings.get("speck", 0.15), 0.15)
    lon, lat, project, to_frame, scale, _, _ = make_frame(name, world, frame_settings)
    own_key = natural_earth_name(name)
    own = world[own_key]
    if name == "Finland":
        own = own.union(world["Aland"])
    is_russia = name == "Russia"
    is_spain = name == "Spain"
    frame = box(-2, -2, FRAME_WIDTH + 2, FRAME_HEIGHT + 2)
    country_provinces = provinces.get(PROVINCE_COUNTRIES.get(name, own_key), [])

    def select(regions):
        """The part of the country in some regions, in longitude and latitude."""
        shapes = []
        for region in regions:
            if region == "Kosovo":
                shapes.append(kosovo)
            elif region == "Aland":
                shapes.append(world["Aland"])
            elif region == "Crimea":
                shapes += [s for n, _, s in provinces["Russia"] if n in ("Crimea", "Sevastopol")]
            elif region.startswith("region:"):
                found = [s for _, r, s in country_provinces if r == region[7:]]
                if not found:
                    sys.exit(f"{name}: no region {region[7:]} in Natural Earth.")
                shapes += found
            else:
                found = [s for n, _, s in country_provinces if n == region]
                if not found:
                    sys.exit(f"{name}: no {region} in Natural Earth.")
                shapes += found
        return unary_union(shapes).intersection(own.buffer(0.01))

    # The areas, and the rest.
    areas, taken = [], MultiPolygon()
    for key, regions in parts:
        area = select(regions).difference(taken)
        areas.append((key, area))
        taken = taken.union(area)
    areas.insert(0, (rest_key, own.difference(taken)))

    # The Canary Islands go in a box, with their own projection, scaled down to fit.
    canaries = [s for _, r, s in country_provinces if r == "Canary Is."] if is_spain else []
    if canaries:
        canary_centre = unary_union(canaries).centroid
        canary_project = projection(canary_centre.x, canary_centre.y)
        left, top, right, bottom = canary_project(unary_union(canaries)).bounds
        width, height = CANARIES.bounds[2] - CANARIES.bounds[0], CANARIES.bounds[3] - CANARIES.bounds[1]
        inset_scale = min(scale, (width - 8) / (right - left), (height - 8) / (bottom - top))
        centre = [(left + right) / 2, (top + bottom) / 2]
        middle = [CANARIES.centroid.x, CANARIES.centroid.y]
        canary_area = unary_union(canaries).buffer(0.05)

    def place(area):
        """Projects an area into the frame, with the Canary Islands in their box."""
        if not canaries:
            placed = to_frame(area)
        else:
            placed = to_frame(area.difference(canary_area))
            islands = area.intersection(canary_area)
            if not islands.is_empty:
                inset = shapely.transform(canary_project(islands), lambda c: (c - centre) * inset_scale + middle)
                placed = placed.difference(CANARIES).union(inset)
        if is_russia:
            placed = placed.buffer(0.15).buffer(-0.15)  # Join the two halves.
        placed = placed.buffer(0)
        if "dots" in settings:
            placed = add_dots(placed, settings["dots"])
        return placed.intersection(frame)

    # The coasts are simplified first, as on the country map; the regions are cut out of that outline,
    # and the last area takes the rest of it.
    outline = place(own).simplify(tolerance)
    placed = [(key, place(area).intersection(outline)) for key, area in areas[1:]]
    rest = outline.difference(unary_union([MultiPolygon(), *(area for _, area in placed)]))
    placed = [(rest_key, rest), *placed]
    placed = [(key, area.buffer(0)) for key, area in placed if not area.is_empty]
    # Leave out the islands that are too small to see, before simplifying, so they don't add points.
    speck = frame_settings.get("speck", 0.15)
    placed = [(key, MultiPolygon([p for p in polygons(area) if p.area > speck] or polygons(area))) for key, area in placed]
    simple = shapely.coverage_simplify([area for _, area in placed], tolerance)
    cleaned = []
    for (key, area), small in zip(placed, simple):
        kept = [p for p in polygons(small.buffer(0)) if p.area > 0.15] or polygons(area)
        cleaned.append((key, MultiPolygon(kept).buffer(0)))

    # Other land, without names.
    if is_russia:
        region = box(-180, 5, 180, 89)
    else:
        region = nearby(lon, lat, settings.get("reach", (60, 35)))
    land = []
    for key, area in world.items():
        if key == own_key or (name == "Finland" and key == "Aland"):
            continue
        area = area.intersection(region)
        if area.is_empty:
            continue
        area = to_frame(area).buffer(0).intersection(frame)
        if canaries:
            area = area.difference(CANARIES)
        land += [p for p in polygons(area.simplify(tolerance)) if p.area > land_speck]

    return cleaned, MultiPolygon(land).buffer(0), bool(canaries)


def draw_base(group, land, has_canaries):
    """The first lines of a map of peoples or religions: the other land, and the box of the Canary Islands."""
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">', f'  <g id="{group}">']
    if not land.is_empty:
        svg.append(f'    <path class="land" fill="var(--map-land)" {AREA_STYLE} d="{path_data(land)}"/>')
    if has_canaries:
        x, y, right, bottom = CANARIES.bounds
        svg.append(
            f'    <rect x="{x:g}" y="{y:g}" width="{right - x:g}" height="{bottom - y:g}" '
            'fill="var(--map-sea)" stroke="var(--map-line)"/>'
        )
    return svg


LIGHT_PAIR = {"Buddhism", "Christianity"}  # Two light colours: their stripes have a line between them.


def draw_areas(group, areas, land, has_canaries, variable, wide_first=False, borders=False):
    """Draws areas in their colours, with stripes where they have several: [(colours, shape)].

    With wide_first, the stripes of the first colour are 4 units wide and the others 2. With borders, areas of the same
    colour keep the one between them.
    """
    def outline(shapes):
        return "".join(path_data(shape) for shape in shapes) if borders else path_data(unary_union(shapes))

    svg = draw_base(group, land, has_canaries)
    # Each area in its first colour, with its borders.
    fills = {}
    for colours, area in areas:
        fills.setdefault(colours[0], []).append(area)
    for colour, shapes in sorted(fills.items()):
        svg.append(f'    <path fill="var({variable(colour)})" {AREA_STYLE} d="{outline(shapes)}"/>')
    # Then the stripes, and the borders again over them.
    bands, striped, light = {}, [], []
    for colours, area in areas:
        if len(colours) > 1:
            striped.append(area)
            bands_of_area = stripes(area, (colours[0], *colours), 2) if wide_first else stripes(area, colours)
            for colour, band in bands_of_area.items():
                bands.setdefault(colour, []).append(band)
            if LIGHT_PAIR == set(colours):
                light.extend(bands_of_area.values())
    for colour, shapes in sorted(bands.items()):
        svg.append(f'    <path fill="var({variable(colour)})" d="{path_data(unary_union(shapes))}"/>')
    if light:
        svg.append(f'    <path fill="none" stroke="var(--map-line)" stroke-width=".4" d="{path_data(unary_union(light))}"/>')
    if striped:
        svg.append(f'    <path fill="none" {AREA_STYLE} d="{outline(striped)}"/>')
    svg.append("  </g>")
    return "\n".join([*svg, "</svg>", ""])


def draw_peoples(name, world, provinces, kosovo):
    """Draws assets/maps/<code>-peoples.svg: the official languages of a country, by area."""
    cleaned, land, has_canaries = cut_areas(name, world, provinces, kosovo, LANGUAGE_AREAS.get(name, []), (0,))
    svg = draw_areas("languages", cleaned, land, has_canaries, lambda colour: f"--lang-{colour}")
    if "dots" in SETTINGS.get(name, {}):  # In the dark theme, the first colour is too close to that of the sea.
        svg = svg.replace('stroke="var(--map-line)"', 'stroke="var(--muted)"')
    return svg


# The regions of each line of the key of the maps of religions, in the order of js/countries.js, as in LANGUAGE_AREAS.
# None takes the rest. The countries that aren't here have one line. See specs/religions/spec.md.
RELIGION_AREAS = {
    "Albania": [
        None,
        ["Lezhë"],
        ["Shkodër"],
        ["Gjirokastër"],
    ],
    "Bosnia and Herzegovina": [
        None,
        ["Banja Luka", "Bijeljina", "Doboj", "Foča", "Sarajevo-romanija", "Trebinje", "Vlasenica"],
        ["Central Bosnia"],
        ["Posavina", "West Herzegovina", "West Bosnia"],
        ["Herzegovina-Neretva"],
        ["Brčko Distrikt"],
    ],
    "Bulgaria": [
        None,
        ["Shumen", "Silistra", "Targovishte"],
        ["Razgrad", "Smolyan"],
        ["Kardzhali"],
    ],
    "Estonia": [
        ["Harju", "Ida-Viru"],
        None,
    ],
    "Germany": [
        None,
        ["Baden-Württemberg", "Nordrhein-Westfalen", "Rheinland-Pfalz"],
        ["Bayern", "Saarland"],
    ],
    "Ghana": [
        None,
        ["Northern"],
        ["Upper East", "Upper West"],
    ],
    "Hungary": [
        None,
        ["Szabolcs-Szatmár-Bereg", "Nyíregyháza"],
        ["Hajdú-Bihar", "Debrecen"],
    ],
    "Montenegro": [
        None,
        ["Bar", "Berane", "Bijelo Polje"],
        ["Plav", "Rožaje", "Ulcinj"],
    ],
    "Netherlands": [
        None,
        ["Limburg", "Noord-Brabant", "Noord-Holland"],
    ],
    "North Macedonia": [
        None,
        [
            "Aračinovo", "Bogovinje", "Centar župa", "Čair", "Debar", "Lipkovo", "Mavrovo and Rostusa", "Plasnica",
            "Saraj", "Studeničani", "Šuto Orizari", "Tearce", "Tetovo", "Vrapcište", "Želino",
        ],
        ["Butel", "Gazi Baba", "Gradsko", "Jegunovce", "Karbinci", "Konče", "Kruševo", "Kumanovo", "Resen", "Sopište", "Vasilevo"],
        ["Brvenica", "Čaška", "Dolneni", "Gostivar", "Kičevo", "Drugovo", "Oslomej", "Vraneštica", "Zajas", "Struga"],
    ],
    "Romania": [
        None,
        ["Mures"],
        ["Satu Mare"],
        ["Harghita"],
        ["Covasna"],
    ],
    "Serbia": [
        None,
        ["Kosovo"],
        ["Raški", "Pcinjski"],
        ["Severno-Backi"],
        ["Severno-Banatski"],
    ],
    "Switzerland": [
        None,
        ["Zürich", "Basel-Landschaft", "Thurgau", "Appenzell Ausserrhoden", "Glarus"],
        ["Bern", "Schaffhausen"],
        ["Graubünden"],
    ],
    "United Kingdom": [
        None,
        ["region:Northern Ireland"],
        ["region:Eastern", "region:South Western", "region:North Eastern", "region:Highlands and Islands"],
        ["region:West Wales and the Valleys", "region:East Wales"],
    ],
    "Brazil": [
        None,
        ["Acre", "Rondônia"],
        ["Piauí", "Sergipe"],
    ],
    "Chile": [
        None,
        ["Bío-Bío", "La Araucanía", "Los Ríos", "Ñuble"],
    ],
    "Guyana": [
        None,
        ["Cuyuni-Mazaruni", "Demerara-Mahaica", "East Berbice-Corentyne", "Essequibo Islands-West Demerara", "Mahaica-Berbice"],
    ],
    "Mexico": [
        None,
        ["Campeche", "Chiapas", "Quintana Roo", "Tabasco"],
    ],
    "Peru": [
        None,
        ["Amazonas", "Ayacucho", "Huancavelica", "Huánuco", "Loreto", "Pasco", "San Martín", "Ucayali"],
    ],
    "Suriname": [
        None,
        ["Saramacca", "Wanica"],
        ["Nickerie"],
        ["Commewijne"],
    ],
    "Trinidad and Tobago": [
        None,
        ["Chaguanas", "Couva-Tabaquite-Talparo", "Princes Town", "Rio Claro-Mayaro", "Siparia"],
        ["Penal-Debe"],
    ],
    "Angola": [
        None,
        ["Bengo", "Luanda", "Lunda Sul", "Moxico", "Uíge"],
        ["Cunene"],
        ["Lunda Norte"],
    ],
    "Benin": [
        None,
        ["Atlantique", "Zou"],
        ["Atakora", "Kouffo", "Mono"],
        ["Alibori", "Borgou", "Donga"],
    ],
    "Burkina Faso": [
        None,
        ["region:Boucle du Mouhoun", "region:Centre", "region:Centre-Est", "region:Centre-Ouest", "region:Centre-Sud", "region:Plateau-Central"],
        ["region:Est"],
        ["region:Sud-Ouest"],
    ],
    "Ethiopia": [
        None,
        ["Oromiya", "Benshangul-Gumaz"],
        ["Dire Dawa", "Harari People"],
        ["Afar", "Somali"],
    ],
    "Guinea": [
        None,
        ["region:Nzérékoré"],
    ],
    "Guinea-Bissau": [
        None,
        ["Oio", "Tombali"],
        ["Biombo", "Cacheu"],
        ["Bissau"],
        ["Bolama"],
    ],
    "Kenya": [
        None,
        ["Coast"],
        ["North-Eastern"],
    ],
    "Malawi": [
        None,
        ["region:Southern", "Machinga"],
    ],
    "Mozambique": [
        None,
        ["Cabo Delgado", "Niassa"],
        ["Nampula"],
    ],
    "Sierra Leone": [
        None,
        ["Eastern", "Western"],
    ],
    "Georgia": [
        None,
        ["Ajaria", "Kvemo Kartli"],
        ["Samtskhe-Javakheti"],
    ],
    "India": [
        None,
        ["Jammu and Kashmir", "Ladakh"],
        ["Lakshadweep"],
        ["Punjab"],
        ["Assam", "Kerala", "West Bengal"],
        ["Andaman and Nicobar", "Goa", "Manipur"],
        ["Sikkim"],
        ["Arunachal Pradesh"],
        ["Meghalaya", "Mizoram", "Nagaland"],
    ],
    "Indonesia": [
        None,
        ["Bali"],
        ["Nusa Tenggara Timur", "Papua"],
        ["Sulawesi Utara", "Papua Barat"],
        ["Maluku", "Maluku Utara", "Sumatera Utara", "Kalimantan Barat"],
    ],
    "Israel": [
        None,
        ["Haifa", "Jerusalem", "HaZafon"],
    ],
    "Kazakhstan": [
        None,
        ["Aqmola", "East Kazakhstan", "Qaraghandy", "Pavlodar"],
        ["Qostanay", "North Kazakhstan"],
    ],
    "Malaysia": [
        None,
        ["Selangor", "Kuala Lumpur", "Johor", "Perak", "Pulau Pinang"],
        ["Sabah"],
        ["Sarawak"],
    ],
    "Mongolia": [
        None,
        ["Bayan-Ölgiy"],
    ],
    "Myanmar": [
        None,
        ["Kachin", "Kayah"],
        ["Chin"],
        ["Rakhine"],
    ],
    "Philippines": [
        None,
        ["region:Autonomous Region in Muslim Mindanao (ARMM)"],
    ],
    "Sri Lanka": [
        None,
        ["Gampaha", "Puttalama"],
        ["Nuvara Ĕliya"],
        ["Yāpanaya", "Kilinŏchchi", "Mulativ", "Vavuniyāva"],
        ["Maḍakalapuva"],
        ["Ampāra"],
        ["Trikuṇāmalaya"],
        ["Mannārama"],
    ],
    "Thailand": [
        None,
        ["Krabi", "Phangnga", "Songkhla"],
        ["Satun", "Yala"],
        ["Narathiwat", "Pattani"],
    ],
    "Solomon Islands": [
        None,
        ["Choiseul", "Guadalcanal", "Makira", "Malaita"],
    ],
}


def read_religions(code):
    """Returns the names of the religions of each entry of the key of a country, from js/countries.js."""
    source = (ROOT / "js" / "countries.js").read_text(encoding="utf-8")
    key = re.search(rf'"assets/maps/{code}-religions\.svg",\s*key: \[(.*?)\],\n    ', source, re.S)[1]
    return [tuple(re.findall(r'name: "([^"]+)"', entry)) for entry in re.findall(r"religions: \[(.*?)\]", key)]


def draw_religions(name, code, world, provinces, kosovo):
    """Draws assets/maps/<code>-religions.svg: the main religions of a country, by area."""
    religions = read_religions(code)
    regions = RELIGION_AREAS.get(name, [None])
    if len(regions) != len(religions) or regions.count(None) != 1:
        sys.exit(f"{name}: the key in js/countries.js doesn't match RELIGION_AREAS.")
    parts = [(index, area) for index, area in enumerate(regions) if area]
    cleaned, land, has_canaries = cut_areas(name, world, provinces, kosovo, parts, regions.index(None))
    areas = [(religions[index], area) for index, area in cleaned]
    return draw_areas(
        "religions", areas, land, has_canaries,
        lambda religion: f"--religion-{religion.lower().replace(' ', '-')}", wide_first=True, borders=True,
    )


# The world map of the progress: see specs/world/spec.md.
WORLD_WIDTH = 10000  # The coordinates are whole numbers, so this is also the detail of the map.
WORLD_EDGE = -169  # Longitude of the left and right edges, between Russia and Alaska.
WORLD_TOP, WORLD_BOTTOM = 83.7, -56
WORLD_TOLERANCE = 5  # How much the shapes are simplified.
WORLD_SPECK = 120  # Islands with a smaller area are left out, unless they are the largest part of a country.
EQUAL_EARTH = (1.340264, -0.081106, 0.000893, 0.003796)
# Longitude and latitude of the corners of each continent: left, top, right, bottom.
WORLD_VIEWS = {
    "Africa": (-27, 38, 59, -36),
    "Asia": (26, 56, 150, -11),
    "Europe": (-25, 71.5, 50, 34),
    "North America": (-150, 72, -55, 6),
    "Oceania": (112, 20, 190, -48),
    "South America": (-83, 13, -34, -56),
}
# Longitude and latitude of the capitals of the countries whose middle is outside the view of their continent.
WORLD_DOTS = {"Kiribati": (172.98, 1.36), "Russia": (37.62, 55.75)}


def equal_earth(c):
    """The Equal Earth projection, with the edges of the map at WORLD_EDGE."""
    a1, a2, a3, a4 = EQUAL_EARTH
    half = math.sqrt(3) / 2
    lon = np.radians(c[:, 0] - (WORLD_EDGE + 180))
    t = np.arcsin(half * np.sin(np.radians(c[:, 1])))
    x = lon * np.cos(t) / (half * (a1 + 3 * a2 * t**2 + t**6 * (7 * a3 + 9 * a4 * t**2)))
    return np.c_[x, -t * (a1 + a2 * t**2 + t**6 * (a3 + a4 * t**2))]


def to_world(c):
    """Changes longitudes and latitudes to the coordinates of the world map."""
    left, top = equal_earth(np.array([[WORLD_EDGE, 0.0]]))[0, 0], equal_earth(np.array([[0.0, WORLD_TOP]]))[0, 1]
    return (equal_earth(c) - [left, top]) * WORLD_WIDTH / (-2 * left)


def project_world(area):
    """Moves what is to the west of the left edge to the right edge, and projects it."""
    west = translate(area.intersection(box(-180, -90, WORLD_EDGE, 90)), 360)
    east = area.intersection(box(WORLD_EDGE, -90, 180, 90))
    return shapely.transform(shapely.segmentize(unary_union([west, east]), 1), to_world).buffer(0)


def short_path(area):
    """Path data in whole numbers, each point relative to the previous one."""
    data = ""
    for index, polygon in enumerate(sorted(polygons(area), key=lambda p: -p.area)):
        if index and polygon.area < WORLD_SPECK:
            continue
        for ring in [polygon.exterior, *polygon.interiors]:
            points = [(round(x), round(y)) for x, y in ring.coords[:-1]]
            points = [p for i, p in enumerate(points) if i == 0 or p != points[i - 1]]
            if len(points) < 3:
                continue
            steps = " ".join(f"{x - a} {y - b}" for (a, b), (x, y) in zip(points, points[1:]))
            data += f"M{points[0][0]} {points[0][1]}l{steps.replace(' -', '-')}z"
    return data


def draw_world(countries, world):
    """Returns js/world.js, with the shape of every country."""
    names = [name for name in world if name != "Antarctica"]
    full = {name: project_world(world[name]) for name in names}
    # All together, so that neighbours still share the same border.
    simple = dict(zip(names, shapely.coverage_simplify(np.array(list(full.values()), dtype=object), WORLD_TOLERANCE)))

    views = {}
    for continent, (left, top, right, bottom) in WORLD_VIEWS.items():
        grid = to_world(np.array([[x, y] for x in np.linspace(left, right, 30) for y in np.linspace(top, bottom, 30)]))
        views[continent] = [round(value) for value in (*grid.min(axis=0), *np.ptp(grid, axis=0))]

    keys = {natural_earth_name(name) for name in countries}
    other = short_path(unary_union([area for name, area in simple.items() if name not in keys]))
    height = round(to_world(np.array([[0.0, WORLD_BOTTOM]]))[0, 1])
    lines = [
        "// The shape of each country on the world map, and the part of the map that shows each continent.",
        "// Made by tools/maps.py from Natural Earth (public domain): don't edit it by hand.",
        "export const WORLD = {",
        f"  size: [{WORLD_WIDTH}, {height}],",
        "  views: {",
        *(f"    {json.dumps(continent)}: {view}," for continent, view in views.items()),
        "  },",
        "  // Land that isn't of a country of the app.",
        f'  other: "{other}",',
        "  // x and y are the place of the dot, and size is the square root of the area of the largest part.",
        "  countries: {",
    ]
    for name, (code, _) in countries.items():
        key = natural_earth_name(name)
        largest = max(polygons(full[key]), key=lambda p: p.area)
        dot = largest.representative_point()
        x, y = to_world(np.array([WORLD_DOTS[name]]))[0] if name in WORLD_DOTS else (dot.x, dot.y)
        path = short_path(simple[key])
        lines.append(f'    {code}: {{ x: {round(x)}, y: {round(y)}, size: {math.sqrt(largest.area):.1f}, path: "{path}" }},')
    return "\n".join([*lines, "  },", "};", ""])


def read_world():
    """Returns the shapes of the countries, with the choices about borders in specs/map/spec.md, and Kosovo."""
    world = read_shapes(COUNTRIES_FILE)
    world["Brazil"] = world["Brazil"].union(world.pop("Brazilian Island"))  # Disputed with Uruguay.
    standard = read_shapes(STANDARD_FILE)
    world["Sudan"] = standard["Sudan"]  # With Abyei, which the other edition leaves empty.
    # The Golan Heights are in Syria for the United Nations. The other edition leaves them empty.
    golan = standard["Israel"].difference(world["Israel"].buffer(0.001)).intersection(box(35.5, 32.6, 36, 33.4))
    world["Syria"] = world["Syria"].union(golan.buffer(0.002)).difference(unary_union([world["Israel"], world["Jordan"], world["Lebanon"]]))
    return world, standard["Kosovo"]


def main():
    countries = read_countries()
    if sys.argv[1:] in ([], ["--world"]):
        world, _ = read_world()
        source = draw_world(countries, world)
        WORLD_OUTPUT.write_text(source, encoding="utf-8", newline="\n")
        print(f"js/world.js  {len(source) / 1024:.0f} KB", flush=True)
        if sys.argv[1:]:
            return

    territories = read_territories()
    spanish_names = read_spanish_names()
    chosen = sys.argv[1:] or list(countries)
    unknown = [name for name in chosen if name not in countries]
    if unknown:
        sys.exit(f"Not in js/countries.js: {', '.join(unknown)}")

    world, kosovo = read_world()
    kosovo_line = kosovo.boundary.intersection(world["Republic of Serbia"].buffer(-0.01))
    if kosovo_line.geom_type != "LineString":
        kosovo_line = linemerge(kosovo_line)

    provinces = read_provinces()
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for name in chosen:
        code, neighbours = countries[name]
        svg = draw_map(name, neighbours, territories.get(name, {}), world, kosovo_line, spanish_names)
        (OUTPUT / f"{code}.svg").write_text(svg, encoding="utf-8", newline="\n")
        print(f"assets/maps/{code}.svg  {name}  {len(svg) / 1024:.0f} KB", flush=True)
        svg = draw_peoples(name, world, provinces, kosovo)
        (OUTPUT / f"{code}-peoples.svg").write_text(svg, encoding="utf-8", newline="\n")
        print(f"assets/maps/{code}-peoples.svg  {name}, peoples by language  {len(svg) / 1024:.0f} KB", flush=True)
        svg = draw_religions(name, code, world, provinces, kosovo)
        (OUTPUT / f"{code}-religions.svg").write_text(svg, encoding="utf-8", newline="\n")
        print(f"assets/maps/{code}-religions.svg  {name}, main religion  {len(svg) / 1024:.0f} KB", flush=True)


if __name__ == "__main__":
    main()
