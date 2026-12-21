# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy==2.5.5", "pillow==13.0.0", "shapely==2.2.0"]
# ///
"""Draws assets/maps/<code>.svg from Natural Earth data. The app never uses this file.

    uv run tools/maps.py                  # every country in js/countries.js
    uv run tools/maps.py Spain "San Marino"  # only these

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
from shapely.geometry import LineString, MultiPolygon, Point, box, shape
from shapely.ops import linemerge, unary_union

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "assets" / "maps"
CACHE = Path(tempfile.gettempdir()) / "flageeks-natural-earth"

# A fixed commit, so the same script always draws the same maps.
SOURCE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/"
COUNTRIES_FILE = "ne_10m_admin_0_countries_ukr.geojson"  # Crimea in Ukraine, Kosovo in Serbia.
KOSOVO_FILE = "ne_10m_admin_0_countries.geojson"  # Only for the Kosovo line.
PROVINCES_FILE = "ne_10m_admin_1_states_provinces.geojson"  # Only for the peoples of Spain and the religions of the United Kingdom.

# Names in js/countries.js that are different in Natural Earth.
NATURAL_EARTH_NAMES = {"Serbia": "Republic of Serbia", "Vatican City": "Vatican"}

# Long names that take two lines.
TWO_LINES = {
    "Bosnia and Herzegovina": ["Bosnia and", "Herzegovina"],
    "North Macedonia": ["North", "Macedonia"],
    "United Kingdom": ["United", "Kingdom"],
    "Bosnia y Herzegovina": ["Bosnia y", "Herzegovina"],
    "Macedonia del Norte": ["Macedonia", "del Norte"],
    "Reino Unido": ["Reino", "Unido"],
    # The maps of religions.
    "Northern Ireland": ["Northern", "Ireland"],
    "Irlanda del Norte": ["Irlanda", "del Norte"],
    "Yorkshire and The Humber": ["Yorkshire and", "The Humber"],
    "Yorkshire y Humber": ["Yorkshire", "y Humber"],
    "East Midlands": ["East", "Midlands"],
    "West Midlands": ["West", "Midlands"],
    "Midlands del Este": ["Midlands", "del Este"],
    "Midlands del Oeste": ["Midlands", "del Oeste"],
    "East of England": ["East of", "England"],
    "Este de Inglaterra": ["Este de", "Inglaterra"],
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
SETTINGS = {
    "Argentina": {"fill": 0.85, "shift": [0, 8], "at": {"Argentina": [140, 78], "Bolivia": [142, 11], "Brazil": [226, 34], "Chile": [80, 96], "Paraguay": [171, 31], "Uruguay": [219, 88]}},
    "Spain": {"at": {"Spain": [138, 94], "Andorra": [194, 43], "France": [200, 17], "Morocco": [122, 182], "Portugal": [44, 100]}},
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
}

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


def name_size(name, em):
    lines = TWO_LINES.get(name, [name])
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


def draw_name(name, position, is_country, em, font):
    _, x, y, _, _, over = position
    on_itself = is_country and over["own"] > 0.35
    if on_itself:
        behind = "country"
    else:
        neighbour = over["neighbour"] + (0 if is_country else over["own"])
        areas = {"neighbour": neighbour, "land": over["land"], "sea": 1 - sum(over.values())}
        behind = max(areas, key=areas.get)
    colour = "--on-accent" if on_itself else "--text"
    lines = TWO_LINES.get(name, [name])
    baseline = y + em * 0.33 - em * 0.5 * (len(lines) - 1)
    content = lines[0] + "".join(f' <tspan x="{x:.1f}" dy="1em">{line}</tspan>' for line in lines[1:])
    weight = ' font-weight="700"' if is_country else ""
    size = f' font-size="{font * 100:g}%"' if font != 1 else ""
    return (
        f'    <text x="{x:.1f}" y="{baseline:.1f}" text-anchor="middle" fill="var({colour})" '
        f'stroke="var(--map-{behind})" stroke-width="2.5" stroke-linejoin="round" '
        f'paint-order="stroke"{weight}{size}>{content}</text>'
    )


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


def draw_map(name, neighbour_names, world, kosovo_line, spanish_names):
    settings = SETTINGS.get(name, {})
    tolerance = settings.get("tol", 0.3)
    font = settings.get("font", 1)
    em = NAME_SIZE * font
    own_key = natural_earth_name(name)
    neighbour_keys = {natural_earth_name(n): n for n in neighbour_names}
    for key in [own_key, *neighbour_keys]:
        if key not in world:
            sys.exit(f"{key} isn't in Natural Earth. Add its name there to NATURAL_EARTH_NAMES.")

    lon, lat, project, to_frame, scale, (width, height), (shift_x, shift_y) = make_frame(name, world, settings)
    is_russia = name == "Russia"

    # Cut, simplify and clean every country that is in the frame.
    if is_russia:
        region = box(-180, 5, 180, 89)
    else:
        region = box(lon - 60, max(-89, lat - 35), lon + 60, min(89, lat + 35))
    frame = box(-2, -2, FRAME_WIDTH + 2, FRAME_HEIGHT + 2)  # A little more, to hide the cut edges.
    visible = {}
    for key, area in world.items():
        area = area if key == own_key else area.intersection(region)
        if area.is_empty:
            continue
        area = to_frame(area).buffer(0)
        if key == own_key and is_russia:
            area = area.buffer(0.15).buffer(-0.15)  # Join the two halves.
        area = area.intersection(frame)
        if area.is_empty:
            continue
        is_named = key == own_key or key in neighbour_keys
        smallest = 0.15 if is_named else settings.get("speck", 0.15)
        kept = [p for p in polygons(area.simplify(tolerance)) if p.area > smallest]
        if not kept and is_named:
            kept = polygons(area)
        if kept:
            visible[key] = MultiPolygon(kept).buffer(0)
    missing = [n for key, n in neighbour_keys.items() if key not in visible]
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
    areas = {name: country, **{n: visible[key] for key, n in neighbour_keys.items()}}

    def draw_names(language, translations, fixed):
        positions = place_names({
            n: find_positions(
                translations.get(n, n), area.intersection(inner), n == name, is_small,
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
        group += [draw_name(translations.get(n, n), p, n == name, em, font) for n, p in positions.items()]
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
    svg += draw_names("en", {}, fixed)
    svg += draw_names("es", spanish_names, fixed | settings.get("at_es", {}))
    return "\n".join([*svg, "</svg>", ""])


# The peoples of Spain: see specs/peoples/spec.md. Communities by their name in Natural Earth.
LANGUAGES = {
    "basque": ["País Vasco"],
    "catalan": ["Cataluña", "Valenciana", "Islas Baleares"],
    "galician": ["Galicia"],
    "navarre": ["Foral de Navarra"],
}
REGIONAL_PEOPLES = {  # English, Spanish, communities. Provinces of León go to the Leonese.
    "Andalusians": ("Andaluces", ["Andalucía"]),
    "Aragonese": ("Aragoneses", ["Aragón"]),
    "Asturians": ("Asturianos", ["Asturias"]),
    "Balearics": ("Baleares", ["Islas Baleares"]),
    "Basques": ("Vascos", ["País Vasco"]),
    "Canary Islanders": ("Canarios", ["Canary Is."]),
    "Cantabrians": ("Cántabros", ["Cantabria"]),
    "Castilians": ("Castellanos", ["Castilla y León", "Madrid", "Castilla-La Mancha"]),
    "Catalans": ("Catalanes", ["Cataluña"]),
    "Extremadurans": ("Extremeños", ["Extremadura"]),
    "Galicians": ("Gallegos", ["Galicia"]),
    "Leonese": ("Leoneses", []),
    "Murcians": ("Murcianos", ["Murcia"]),
    "Navarrese": ("Navarros", ["Foral de Navarra"]),
    "Riojans": ("Riojanos", ["La Rioja"]),
    "Valencians": ("Valencianos", ["Valenciana"]),
    "": ("", ["Ceuta", "Melilla"]),  # Part of Spain, without a name.
}
LEONESE_PROVINCES = {"León", "Zamora", "Salamanca"}
PEOPLES_FONT = 0.8
PEOPLES_FRAME = {"fill": 0.9, "shift": [4, 0]}  # Spain alone fills more of the frame than on its map.
PEOPLES_AT = {"Canary Islanders": [53, 159], "Basques": [122, 30]}  # Centre of a name, when the automatic position isn't good. Keys as in REGIONAL_PEOPLES.
INSET = box(2, 150, 104, 198)  # The box of the Canary Islands.
STRIPE = 3  # Width of the stripes of Navarre.


def read_provinces():
    """Returns [(province, community, shape)] for Spain."""
    return [
        (f["properties"]["name"], f["properties"]["region"], shape(f["geometry"]).buffer(0))
        for f in download(PROVINCES_FILE)
        if f["properties"]["admin"] == "Spain"
    ]


def four_colours(areas):
    """Gives each area a colour from 1 to 4, so that two areas that touch never share one."""
    names = list(areas)
    touching = {a: {b for b in names if b != a and areas[a].distance(areas[b]) < 0.5} for a in names}
    names.sort(key=lambda a: -len(touching[a]))
    colours = {}

    def assign(index):
        if index == len(names):
            return True
        for colour in range(1, 5):
            if all(colours.get(other) != colour for other in touching[names[index]]):
                colours[names[index]] = colour
                if assign(index + 1):
                    return True
        colours.pop(names[index], None)
        return False

    if not assign(0):
        sys.exit("The regional peoples can't be drawn with four colours.")
    return colours


def draw_peoples(world):
    """Draws assets/maps/es-peoples.svg: the peoples of Spain by language and by region."""
    tolerance = 0.4
    _, _, _, to_frame, scale, _, _ = make_frame("Spain", world, PEOPLES_FRAME)
    em = NAME_SIZE * PEOPLES_FONT
    frame = box(-2, -2, FRAME_WIDTH + 2, FRAME_HEIGHT + 2)
    provinces = read_provinces()
    canaries = [s for _, community, s in provinces if community == "Canary Is."]

    # The Canary Islands go in the box, at the same scale, with their own projection.
    canary_centre = unary_union(canaries).centroid
    canary_project = projection(canary_centre.x, canary_centre.y)

    # They are scaled down to fit in the box, as most maps of Spain do.
    left, top, right, bottom = canary_project(unary_union(canaries)).bounds
    width, height = INSET.bounds[2] - INSET.bounds[0], INSET.bounds[3] - INSET.bounds[1]
    inset_scale = min(scale, (width - 8) / (right - left), (height - 8) / (bottom - top))
    centre = [(left + right) / 2, (top + bottom) / 2]

    def to_inset(shapes):
        middle = [INSET.centroid.x, INSET.centroid.y]
        return shapely.transform(canary_project(shapes), lambda c: (c - centre) * inset_scale + middle)

    def place(shapes, community):
        area = to_inset(shapes) if community == "Canary Is." else to_frame(shapes).intersection(frame)
        return area.buffer(0)

    def clean(areas):
        """Simplifies areas that share borders, without gaps between them."""
        keys = list(areas)
        simple = shapely.coverage_simplify([areas[k] for k in keys], tolerance)
        result = {}
        for key, area in zip(keys, simple):
            kept = [p for p in polygons(area.buffer(0)) if p.area > 0.15] or polygons(areas[key])
            result[key] = MultiPolygon(kept).buffer(0)
        return result

    def group(test):
        """Joins the provinces that pass a test."""
        return unary_union([place(s, c) for province, c, s in provinces if test(province, c)])

    # Other land: the countries around Spain, without names.
    region = box(-40, 10, 40, 60)
    land = []
    for key, area in world.items():
        if key == "Spain":
            continue
        area = area.intersection(region)
        if not area.is_empty:
            area = to_frame(area).buffer(0).intersection(frame).difference(INSET)
            land += [p for p in polygons(area.simplify(tolerance)) if p.area > 0.15]
    land_data = path_data(MultiPolygon(land).buffer(0)) if land else ""

    def inset_box():
        return (
            f'    <rect x="{INSET.bounds[0]:g}" y="{INSET.bounds[1]:g}" width="{INSET.bounds[2] - INSET.bounds[0]:g}" '
            f'height="{INSET.bounds[3] - INSET.bounds[1]:g}" fill="var(--map-sea)" stroke="var(--map-line)"/>'
        )

    style = 'stroke="var(--map-line)" stroke-width=".7" stroke-linejoin="round"'
    land_path = f'    <path class="land" fill="var(--map-land)" {style} d="{land_data}"/>'

    # Peoples by language.
    in_group = {c: kind for kind, communities in LANGUAGES.items() for c in communities}
    languages = clean({
        kind: group(lambda p, c, kind=kind: in_group.get(c, "spanish") == kind)
        for kind in [*LANGUAGES, "spanish"]
    })
    navarre = languages["navarre"]
    left, top, right, bottom = navarre.bounds
    bands = [
        shapely.Polygon([(x, top - 1), (x + STRIPE, top - 1), (x + STRIPE - (bottom - top + 2), bottom + 1), (x - (bottom - top + 2), bottom + 1)])
        for x in np.arange(left, right + bottom - top + 4, STRIPE * 2)
    ]
    stripes = unary_union(bands).intersection(navarre)
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">', '  <g id="languages">', land_path, inset_box()]
    for kind in ["spanish", "basque", "catalan", "galician"]:
        svg.append(f'    <path class="{kind}" fill="var(--people-{kind})" {style} d="{path_data(languages[kind])}"/>')
    svg.append(f'    <path class="navarre" fill="var(--people-spanish)" {style} d="{path_data(navarre)}"/>')
    svg.append(f'    <path class="stripes" fill="var(--people-basque)" d="{path_data(stripes)}"/>')
    svg.append(f'    <path fill="none" {style} d="{path_data(navarre)}"/>')
    svg.append("  </g>")

    # Regional peoples.
    def belongs(people, communities):
        def test(province, community):
            if province in LEONESE_PROVINCES:
                return people == "Leonese"
            return community in communities
        return test

    regions = clean({people: group(belongs(people, communities)) for people, (_, communities) in REGIONAL_PEOPLES.items()})
    colours = four_colours(regions)
    svg += ['  <g id="regions">', land_path, inset_box()]
    for colour in range(1, 5):
        data = "".join(path_data(area) for people, area in regions.items() if colours[people] == colour)
        svg.append(f'    <path fill="var(--region-{colour})" {style} d="{data}"/>')
    svg.append("  </g>")

    named = {people: area for people, area in regions.items() if people}
    everything = unary_union(list(regions.values()))
    land_shape = MultiPolygon(land).buffer(0)
    positions = place_names({
        people: find_positions(
            people, area, False, False, MultiPolygon(), everything, land_shape, None, em, PEOPLES_AT.get(people),
        )
        for people, area in named.items()
    })

    def draw_names(language):
        lines, texts = [], []
        for people, position in positions.items():
            _, x, y, label, pointer, _ = position
            name = people if language == "en" else REGIONAL_PEOPLES[people][0]
            if pointer is not None:
                (x1, y1), (x2, y2) = pointer.coords
                lines.append(f'    <path stroke="var(--text)" stroke-width=".8" d="M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}"/>')
            # The outline takes the colour of the region under the middle of the name.
            middle = Point(x, y)
            under = [p for p, area in regions.items() if area.contains(middle)]
            behind = f"--region-{colours[under[0]]}" if under else ("--map-land" if land_shape.contains(middle) else "--map-sea")
            texts.append(
                f'    <text x="{x:.1f}" y="{y + em * 0.33:.1f}" text-anchor="middle" fill="var(--text)" '
                f'stroke="var({behind})" stroke-width="2.5" stroke-linejoin="round" paint-order="stroke" '
                f'font-size="{PEOPLES_FONT * 100:g}%">{name}</text>'
            )
        return [f'  <g id="regions-names-{language}">', *lines, *texts, "  </g>"]

    svg += draw_names("en")
    svg += draw_names("es")
    return "\n".join([*svg, "</svg>", ""])


# The religions of the United Kingdom: see specs/religions/spec.md.
RELIGIONS = {  # The largest answer in each area, from the censuses.
    "England": "christian",
    "Northern Ireland": "christian",
    "Scotland": "none",
    "Wales": "none",
    "North East": "christian",
    "North West": "christian",
    "Yorkshire and The Humber": "christian",
    "East Midlands": "christian",
    "West Midlands": "christian",
    "East of England": "christian",
    "London": "christian",
    "South East": "christian",
    "South West": "christian",
}
NATURAL_EARTH_REGIONS = {"East": "East of England", "Greater London": "London", "Yorkshire and the Humber": "Yorkshire and The Humber"}
RELIGIONS_FONT = 0.8
RELIGIONS_FRAME = {"fill": 0.9}
RELIGIONS_AT = {}  # Centre of a name, when the automatic position isn't good: {"nations" or "regions": {English name: [x, y]}}.


def read_spanish_areas():
    """Returns {English name: Spanish name} of the nations and regions, from the area field of js/spanish.js."""
    source = (ROOT / "js" / "spanish.js").read_text(encoding="utf-8")
    names = re.search(r"\n  area: \{(.*?)\}", source, re.S)[1]
    return dict(re.findall(r'"([^"]+)": "([^"]+)"', names))


def draw_religions(world):
    """Draws assets/maps/gb-religions.svg: the largest answer about religion by nation and by region."""
    tolerance = 0.6
    _, _, _, to_frame, _, _, _ = make_frame("United Kingdom", world, RELIGIONS_FRAME)
    em = NAME_SIZE * RELIGIONS_FONT
    frame = box(-2, -2, FRAME_WIDTH + 2, FRAME_HEIGHT + 2)
    inner = box(0, 0, FRAME_WIDTH, FRAME_HEIGHT)
    spanish = read_spanish_areas()
    units = [
        (f["properties"]["geonunit"], f["properties"]["region"], shape(f["geometry"]).buffer(0))
        for f in download(PROVINCES_FILE)
        if f["properties"]["admin"] == "United Kingdom"
    ]

    def clean(areas):
        """Simplifies areas that share borders, without gaps between them."""
        keys = list(areas)
        simple = shapely.coverage_simplify([areas[k] for k in keys], tolerance)
        result = {}
        for key, area in zip(keys, simple):
            kept = [p for p in polygons(area.buffer(0)) if p.area > 0.15] or polygons(areas[key])
            result[key] = MultiPolygon(kept).buffer(0)
        return result

    def group(key_of):
        areas = {}
        for nation, region, unit in units:
            key = key_of(nation, region)
            areas.setdefault(key, []).append(to_frame(unit).buffer(0).intersection(frame))
        return clean({key: unary_union(parts) for key, parts in areas.items()})

    nations = group(lambda nation, region: nation)
    regions = group(lambda nation, region: NATURAL_EARTH_REGIONS.get(region, region) if nation == "England" else nation)
    unknown = [key for key in [*nations, *regions] if key not in RELIGIONS]
    if unknown:
        sys.exit(f"Not in RELIGIONS: {', '.join(unknown)}")

    # Other land: the countries around the United Kingdom, without names.
    region = box(-40, 30, 40, 75)
    land = []
    for key, area in world.items():
        if key == "United Kingdom":
            continue
        area = area.intersection(region)
        if not area.is_empty:
            area = to_frame(area).buffer(0).intersection(frame)
            land += [p for p in polygons(area.simplify(tolerance)) if p.area > 0.5]
    land_shape = MultiPolygon(land).buffer(0)
    style = 'stroke="var(--map-line)" stroke-width=".7" stroke-linejoin="round"'

    def draw_areas(kind, areas):
        svg = [f'  <g id="{kind}">', f'    <path class="land" fill="var(--map-land)" {style} d="{path_data(land_shape)}"/>']
        for answer in ["christian", "none"]:
            data = "".join(path_data(area) for key, area in areas.items() if RELIGIONS[key] == answer)
            if data:
                svg.append(f'    <path class="{answer}" fill="var(--religion-{answer})" {style} d="{data}"/>')
        return [*svg, "  </g>"]

    def draw_names(kind, areas, language):
        everything = unary_union(list(areas.values()))
        names = {key: key if language == "en" else spanish[key] for key in areas}
        fixed = RELIGIONS_AT.get(kind, {})
        positions = place_names({
            key: find_positions(
                names[key], area.intersection(inner), False, False, MultiPolygon(), everything, land_shape, None, em, fixed.get(key),
            )
            for key, area in areas.items()
        })
        lines, texts = [], []
        for key, (_, x, y, _, pointer, _) in positions.items():
            if pointer is not None:
                (x1, y1), (x2, y2) = pointer.coords
                lines.append(f'    <path stroke="var(--text)" stroke-width=".8" d="M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}"/>')
            # The outline takes the colour of the area under the middle of the name.
            middle = Point(x, y)
            under = [k for k, area in areas.items() if area.contains(middle)]
            behind = f"--religion-{RELIGIONS[under[0]]}" if under else ("--map-land" if land_shape.contains(middle) else "--map-sea")
            parts = TWO_LINES.get(names[key], [names[key]])
            baseline = y + em * 0.33 - em * 0.5 * (len(parts) - 1)
            content = parts[0] + "".join(f' <tspan x="{x:.1f}" dy="1em">{part}</tspan>' for part in parts[1:])
            texts.append(
                f'    <text x="{x:.1f}" y="{baseline:.1f}" text-anchor="middle" fill="var(--text)" '
                f'stroke="var({behind})" stroke-width="2.5" stroke-linejoin="round" paint-order="stroke" '
                f'font-size="{RELIGIONS_FONT * 100:g}%">{content}</text>'
            )
        return [f'  <g id="{kind}-names-{language}">', *lines, *texts, "  </g>"]

    svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">']
    svg += draw_areas("nations", nations)
    svg += draw_areas("regions", regions)
    for kind, areas in [("nations", nations), ("regions", regions)]:
        svg += draw_names(kind, areas, "en")
        svg += draw_names(kind, areas, "es")
    return "\n".join([*svg, "</svg>", ""])


def main():
    countries = read_countries()
    spanish_names = read_spanish_names()
    chosen = sys.argv[1:] or list(countries)
    unknown = [name for name in chosen if name not in countries]
    if unknown:
        sys.exit(f"Not in js/countries.js: {', '.join(unknown)}")

    world = read_shapes(COUNTRIES_FILE)
    world["Brazil"] = world["Brazil"].union(world.pop("Brazilian Island"))  # Disputed with Uruguay.
    kosovo = read_shapes(KOSOVO_FILE)["Kosovo"]
    kosovo_line = kosovo.boundary.intersection(world["Republic of Serbia"].buffer(-0.01))
    if kosovo_line.geom_type != "LineString":
        kosovo_line = linemerge(kosovo_line)

    OUTPUT.mkdir(parents=True, exist_ok=True)
    for name in chosen:
        code, neighbours = countries[name]
        svg = draw_map(name, neighbours, world, kosovo_line, spanish_names)
        (OUTPUT / f"{code}.svg").write_text(svg, encoding="utf-8", newline="\n")
        print(f"assets/maps/{code}.svg  {name}  {len(svg) / 1024:.0f} KB", flush=True)
        if name == "Spain":
            svg = draw_peoples(world)
            (OUTPUT / "es-peoples.svg").write_text(svg, encoding="utf-8", newline="\n")
            print(f"assets/maps/es-peoples.svg  Peoples of Spain  {len(svg) / 1024:.0f} KB", flush=True)
        if name == "United Kingdom":
            svg = draw_religions(world)
            (OUTPUT / "gb-religions.svg").write_text(svg, encoding="utf-8", newline="\n")
            print(f"assets/maps/gb-religions.svg  Religions of the United Kingdom  {len(svg) / 1024:.0f} KB", flush=True)


if __name__ == "__main__":
    main()
