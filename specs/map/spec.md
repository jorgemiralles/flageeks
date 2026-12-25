# Technical Specification: Country Map

**User story:** [`map.feature`](./map.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md), [`specs/europe/spec.md`](../europe/spec.md), [`specs/theme/spec.md`](../theme/spec.md) and [`specs/slide/spec.md`](../slide/spec.md). Only the changes are described here.

## 1. Overview

This feature gives every card a back:

- The **front** keeps the flag and the facts.
- The **back** has the country's name and a **map**. The neighbours, the countries that share a land border, are named on the map and in its description for screen readers, but not listed below it.
- A **tap or click anywhere on the card**, except on a link, turns it over, with a **flip animation**. There is no visible button: a **hint** below the card says to tap or click it. Keyboard and screen reader users get a **Back** button on the front and a **Front** button on the back, which are shown only when the keyboard focuses them.

On the map, the country is highlighted, its neighbours have a second colour, and other land and the sea are around them. The country and its neighbours have their **names** on it. Learn opens on the front, and moving to another country keeps the side that is showing.

### Out of scope

Names of other land and of seas, zooming, panning, pressing a country to open it, capitals on the map, sea borders, and a world map.

## 2. Data model (`js/countries.js`)

Two new fields in every country:

```js
neighbours: ["Andorra", "France", "Morocco", "Portugal"], map: "assets/maps/es.svg",
```

| Field | Type | Notes |
|---|---|---|
| `neighbours` | array of strings | English short names, in alphabetical order. Empty when there is no land border. They can be countries that aren't in the app. |
| `map` | string | Path to the SVG. |

**Neighbours in the map's label:** `neighbours.join(", ")` after the label, as in section 5. A country without land borders has only the label. `tools/maps.py` also reads the field, to name and colour the neighbours.

### Values

| Country | Neighbours |
|---|---|
| Argentina | Bolivia, Brazil, Chile, Paraguay, Uruguay |
| Spain | Andorra, France, Morocco, Portugal |
| Ghana | Burkina Faso, Ivory Coast, Togo |
| Albania | Greece, Montenegro, North Macedonia, Serbia |
| Andorra | France, Spain |
| Austria | Czechia, Germany, Hungary, Italy, Liechtenstein, Slovakia, Slovenia, Switzerland |
| Belarus | Latvia, Lithuania, Poland, Russia, Ukraine |
| Belgium | France, Germany, Luxembourg, Netherlands |
| Bosnia and Herzegovina | Croatia, Montenegro, Serbia |
| Bulgaria | Greece, North Macedonia, Romania, Serbia, Turkey |
| Croatia | Bosnia and Herzegovina, Hungary, Montenegro, Serbia, Slovenia |
| Cyprus | None |
| Czechia | Austria, Germany, Poland, Slovakia |
| Denmark | Germany |
| Estonia | Latvia, Russia |
| Finland | Norway, Russia, Sweden |
| France | Andorra, Belgium, Germany, Italy, Luxembourg, Monaco, Spain, Switzerland |
| Germany | Austria, Belgium, Czechia, Denmark, France, Luxembourg, Netherlands, Poland, Switzerland |
| Greece | Albania, Bulgaria, North Macedonia, Turkey |
| Hungary | Austria, Croatia, Romania, Serbia, Slovakia, Slovenia, Ukraine |
| Iceland | None |
| Ireland | United Kingdom |
| Italy | Austria, France, San Marino, Slovenia, Switzerland, Vatican City |
| Latvia | Belarus, Estonia, Lithuania, Russia |
| Liechtenstein | Austria, Switzerland |
| Lithuania | Belarus, Latvia, Poland, Russia |
| Luxembourg | Belgium, France, Germany |
| Malta | None |
| Moldova | Romania, Ukraine |
| Monaco | France |
| Montenegro | Albania, Bosnia and Herzegovina, Croatia, Serbia |
| Netherlands | Belgium, Germany |
| North Macedonia | Albania, Bulgaria, Greece, Serbia |
| Norway | Finland, Russia, Sweden |
| Poland | Belarus, Czechia, Germany, Lithuania, Russia, Slovakia, Ukraine |
| Portugal | Spain |
| Romania | Bulgaria, Hungary, Moldova, Serbia, Ukraine |
| Russia | Azerbaijan, Belarus, China, Estonia, Finland, Georgia, Kazakhstan, Latvia, Lithuania, Mongolia, North Korea, Norway, Poland, Ukraine |
| San Marino | Italy |
| Serbia | Albania, Bosnia and Herzegovina, Bulgaria, Croatia, Hungary, Montenegro, North Macedonia, Romania |
| Slovakia | Austria, Czechia, Hungary, Poland, Ukraine |
| Slovenia | Austria, Croatia, Hungary, Italy |
| Sweden | Finland, Norway |
| Switzerland | Austria, France, Germany, Italy, Liechtenstein |
| Ukraine | Belarus, Hungary, Moldova, Poland, Romania, Russia, Slovakia |
| United Kingdom | Ireland |
| Vatican City | Italy |
| Antigua and Barbuda | None |
| Bahamas | None |
| Barbados | None |
| Belize | Guatemala, Mexico |
| Bolivia | Argentina, Brazil, Chile, Paraguay, Peru |
| Brazil | Argentina, Bolivia, Colombia, Guyana, Paraguay, Peru, Suriname, Uruguay, Venezuela |
| Canada | United States |
| Chile | Argentina, Bolivia, Peru |
| Colombia | Brazil, Ecuador, Panama, Peru, Venezuela |
| Costa Rica | Nicaragua, Panama |
| Cuba | None |
| Dominica | None |
| Dominican Republic | Haiti |
| Ecuador | Colombia, Peru |
| El Salvador | Guatemala, Honduras |
| Grenada | None |
| Guatemala | Belize, El Salvador, Honduras, Mexico |
| Guyana | Brazil, Suriname, Venezuela |
| Haiti | Dominican Republic |
| Honduras | El Salvador, Guatemala, Nicaragua |
| Jamaica | None |
| Mexico | Belize, Guatemala, United States |
| Nicaragua | Costa Rica, Honduras |
| Panama | Colombia, Costa Rica |
| Paraguay | Argentina, Bolivia, Brazil |
| Peru | Bolivia, Brazil, Chile, Colombia, Ecuador |
| Saint Kitts and Nevis | None |
| Saint Lucia | None |
| Saint Vincent and the Grenadines | None |
| Suriname | Brazil, Guyana |
| Trinidad and Tobago | None |
| United States | Canada, Mexico |
| Uruguay | Argentina, Brazil |
| Venezuela | Brazil, Colombia, Guyana |
| Algeria | Libya, Mali, Mauritania, Morocco, Niger, Tunisia, Western Sahara |
| Angola | Democratic Republic of the Congo, Namibia, Republic of the Congo, Zambia |
| Benin | Burkina Faso, Niger, Nigeria, Togo |
| Botswana | Namibia, South Africa, Zambia, Zimbabwe |
| Burkina Faso | Benin, Ghana, Ivory Coast, Mali, Niger, Togo |
| Burundi | Democratic Republic of the Congo, Rwanda, Tanzania |
| Cameroon | Central African Republic, Chad, Equatorial Guinea, Gabon, Nigeria, Republic of the Congo |
| Cape Verde | None |
| Central African Republic | Cameroon, Chad, Democratic Republic of the Congo, Republic of the Congo, South Sudan, Sudan |
| Chad | Cameroon, Central African Republic, Libya, Niger, Nigeria, Sudan |
| Comoros | None |
| Democratic Republic of the Congo | Angola, Burundi, Central African Republic, Republic of the Congo, Rwanda, South Sudan, Tanzania, Uganda, Zambia |
| Djibouti | Eritrea, Ethiopia, Somalia |
| Egypt | Israel, Libya, Palestine, Sudan |
| Equatorial Guinea | Cameroon, Gabon |
| Eritrea | Djibouti, Ethiopia, Sudan |
| Eswatini | Mozambique, South Africa |
| Ethiopia | Djibouti, Eritrea, Kenya, Somalia, South Sudan, Sudan |
| Gabon | Cameroon, Equatorial Guinea, Republic of the Congo |
| Gambia | Senegal |
| Guinea | Guinea-Bissau, Ivory Coast, Liberia, Mali, Senegal, Sierra Leone |
| Guinea-Bissau | Guinea, Senegal |
| Ivory Coast | Burkina Faso, Ghana, Guinea, Liberia, Mali |
| Kenya | Ethiopia, Somalia, South Sudan, Tanzania, Uganda |
| Lesotho | South Africa |
| Liberia | Guinea, Ivory Coast, Sierra Leone |
| Libya | Algeria, Chad, Egypt, Niger, Sudan, Tunisia |
| Madagascar | None |
| Malawi | Mozambique, Tanzania, Zambia |
| Mali | Algeria, Burkina Faso, Guinea, Ivory Coast, Mauritania, Niger, Senegal |
| Mauritania | Algeria, Mali, Senegal, Western Sahara |
| Mauritius | None |
| Morocco | Algeria, Spain, Western Sahara |
| Mozambique | Eswatini, Malawi, South Africa, Tanzania, Zambia, Zimbabwe |
| Namibia | Angola, Botswana, South Africa, Zambia |
| Niger | Algeria, Benin, Burkina Faso, Chad, Libya, Mali, Nigeria |
| Nigeria | Benin, Cameroon, Chad, Niger |
| Republic of the Congo | Angola, Cameroon, Central African Republic, Democratic Republic of the Congo, Gabon |
| Rwanda | Burundi, Democratic Republic of the Congo, Tanzania, Uganda |
| São Tomé and Príncipe | None |
| Senegal | Gambia, Guinea, Guinea-Bissau, Mali, Mauritania |
| Seychelles | None |
| Sierra Leone | Guinea, Liberia |
| Somalia | Djibouti, Ethiopia, Kenya |
| South Africa | Botswana, Eswatini, Lesotho, Mozambique, Namibia, Zimbabwe |
| South Sudan | Central African Republic, Democratic Republic of the Congo, Ethiopia, Kenya, Sudan, Uganda |
| Sudan | Central African Republic, Chad, Egypt, Eritrea, Ethiopia, Libya, South Sudan |
| Tanzania | Burundi, Democratic Republic of the Congo, Kenya, Malawi, Mozambique, Rwanda, Uganda, Zambia |
| Togo | Benin, Burkina Faso, Ghana |
| Tunisia | Algeria, Libya |
| Uganda | Democratic Republic of the Congo, Kenya, Rwanda, South Sudan, Tanzania |
| Zambia | Angola, Botswana, Democratic Republic of the Congo, Malawi, Mozambique, Namibia, Tanzania, Zimbabwe |
| Zimbabwe | Botswana, Mozambique, South Africa, Zambia |
| Afghanistan | China, Iran, Pakistan, Tajikistan, Turkmenistan, Uzbekistan |
| Armenia | Azerbaijan, Georgia, Iran, Turkey |
| Azerbaijan | Armenia, Georgia, Iran, Russia, Turkey |
| Bahrain | none |
| Bangladesh | India, Myanmar |
| Bhutan | China, India |
| Brunei | Malaysia |
| Cambodia | Laos, Thailand, Vietnam |
| China | Afghanistan, Bhutan, India, Kazakhstan, Kyrgyzstan, Laos, Mongolia, Myanmar, Nepal, North Korea, Pakistan, Russia, Tajikistan, Vietnam |
| East Timor | Indonesia |
| Georgia | Armenia, Azerbaijan, Russia, Turkey |
| India | Bangladesh, Bhutan, China, Myanmar, Nepal, Pakistan |
| Indonesia | East Timor, Malaysia, Papua New Guinea |
| Iran | Afghanistan, Armenia, Azerbaijan, Iraq, Pakistan, Turkey, Turkmenistan |
| Iraq | Iran, Jordan, Kuwait, Saudi Arabia, Syria, Turkey |
| Israel | Egypt, Jordan, Lebanon, Palestine, Syria |
| Japan | none |
| Jordan | Iraq, Israel, Palestine, Saudi Arabia, Syria |
| Kazakhstan | China, Kyrgyzstan, Russia, Turkmenistan, Uzbekistan |
| Kuwait | Iraq, Saudi Arabia |
| Kyrgyzstan | China, Kazakhstan, Tajikistan, Uzbekistan |
| Laos | Cambodia, China, Myanmar, Thailand, Vietnam |
| Lebanon | Israel, Syria |
| Malaysia | Brunei, Indonesia, Thailand |
| Maldives | none |
| Mongolia | China, Russia |
| Myanmar | Bangladesh, China, India, Laos, Thailand |
| Nepal | China, India |
| North Korea | China, Russia, South Korea |
| Oman | Saudi Arabia, United Arab Emirates, Yemen |
| Pakistan | Afghanistan, China, India, Iran |
| Palestine | Egypt, Israel, Jordan |
| Philippines | none |
| Qatar | Saudi Arabia |
| Saudi Arabia | Iraq, Jordan, Kuwait, Oman, Qatar, United Arab Emirates, Yemen |
| Singapore | none |
| South Korea | North Korea |
| Sri Lanka | none |
| Syria | Iraq, Israel, Jordan, Lebanon, Turkey |
| Tajikistan | Afghanistan, China, Kyrgyzstan, Uzbekistan |
| Thailand | Cambodia, Laos, Malaysia, Myanmar |
| Turkey | Armenia, Azerbaijan, Bulgaria, Georgia, Greece, Iran, Iraq, Syria |
| Turkmenistan | Afghanistan, Iran, Kazakhstan, Uzbekistan |
| United Arab Emirates | Oman, Saudi Arabia |
| Uzbekistan | Afghanistan, Kazakhstan, Kyrgyzstan, Tajikistan, Turkmenistan |
| Vietnam | Cambodia, China, Laos |
| Yemen | Oman, Saudi Arabia |
| Australia | none |
| Fiji | none |
| Kiribati | none |
| Marshall Islands | none |
| Micronesia | none |
| Nauru | none |
| New Zealand | none |
| Palau | none |
| Papua New Guinea | Indonesia |
| Samoa | none |
| Solomon Islands | none |
| Tonga | none |
| Tuvalu | none |
| Vanuatu | none |

### Choices in the data

Borders follow the United Nations, like the list of countries and the population figures.

| Place | Choice |
|---|---|
| Crimea | Part of Ukraine. |
| Kosovo | Drawn inside Serbia, separated by a dashed line, and not listed as a neighbour. Albania therefore borders Serbia. |
| Northern Cyprus, Transnistria | Part of Cyprus and Moldova. |
| Ceuta and Melilla | Part of Spain, so Morocco is a neighbour. |
| Overseas territories | Not neighbours: French Guiana, Saint Martin, Greenland, Gibraltar, and Akrotiri and Dhekelia. Some have their name on the map: see [`specs/territories/spec.md`](../territories/spec.md). |
| French Guiana | Not a neighbour of Brazil and Suriname, because it is a territory of France. |
| Hans Island | Canada and Greenland share it, but Greenland is a territory of Denmark, so it isn't a neighbour. |
| Guyana | Drawn with the Essequibo region, which it governs and Venezuela claims. |
| Western Sahara | Drawn apart from Morocco, with its name, as a neighbour of Algeria, Mauritania and Morocco, because the United Nations lists it as a non-self-governing territory. |
| Somaliland | Drawn as part of Somalia, without a line. |
| Palestine and Israel | Both are named as neighbours of Egypt. |
| Abyei | Drawn in Sudan, as in the standard edition of Natural Earth. South Sudan claims it, and the other edition leaves it empty. |
| Bir Tawil | Neither Egypt nor Sudan claims it, so it is drawn as other land, without a name. |
| Halaib | Drawn in Egypt, which governs it. Sudan claims it. |
| Ilemi | Drawn as in Natural Earth, in Kenya. |
| Kashmir | Drawn as in Natural Earth, along the lines of control: Jammu and Kashmir and Ladakh in India, Gilgit-Baltistan and Azad Kashmir in Pakistan, and Aksai Chin and the Shaksgam valley in China. The three countries claim parts of what the others govern. |
| Arunachal Pradesh, Kalapani | In India, which governs them. China claims the first one and Nepal the second one. |
| Golan Heights | Drawn in Syria, as the United Nations sees them. Israel governs most of them. The edition of Natural Earth used here leaves them empty, so they come from the standard one. |
| Palestine | The West Bank and Gaza, as in Natural Earth, which draws East Jerusalem in Israel. |
| Abkhazia, South Ossetia | Part of Georgia. |
| Nagorno-Karabakh | Part of Azerbaijan. |
| Taiwan | Drawn as other land, without a name, because it isn't a member of the United Nations and isn't in the app. |
| Southern Kurils | Drawn in Russia, which governs them. Japan claims them. |
| Small Pacific and Indian Ocean states | The islands of Kiribati, the Maldives, the Marshall Islands, Micronesia, Palau and Tuvalu are too small to be seen, so each one is drawn as a dot in its place. |

### Sources

| Data | Source |
|---|---|
| Neighbours | [List of countries and territories by number of land borders](https://en.wikipedia.org/wiki/List_of_countries_and_territories_by_number_of_land_borders), compared with the borders in the map data |
| Map shapes | [Natural Earth](https://www.naturalearthdata.com/) 1:10m countries, public domain, in the edition that shows Crimea in Ukraine (`ne_10m_admin_0_countries_ukr`). The Kosovo line, and Sudan with Abyei, come from the standard edition. |

## 3. Maps

One file per country, `assets/maps/<code>.svg`, drawn from Natural Earth by `tools/maps.py`. `AGENTS.md` explains how to run it.

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
  <g id="map">
    <path class="land" fill="var(--map-land)" stroke="var(--map-line)" d="…"/>
    <path class="neighbour" fill="var(--map-neighbour)" stroke="var(--map-line)" d="…"/>
    <path class="country" fill="var(--map-country)" stroke="var(--map-line)" d="…"/>
    <text x="138" y="98" text-anchor="middle" fill="var(--on-accent)" stroke="var(--map-country)" paint-order="stroke" font-weight="700">Spain</text>
    <!-- Only where needed: the line from a name to a tiny neighbour, the Kosovo line, and the circle around a tiny country. -->
  </g>
</svg>
```

- **Projection:** Lambert azimuthal equal-area, centred on the country, with north at the top. Russia is therefore in one piece.
- **Frame:** the country's main territory and nearby islands fill at most 60% of the width and the height. Where the neighbours stay visible, the country can fill up to 85%. Far islands, such as the Canary Islands and Svalbard, can fall outside the frame.
- **Smallest frame:** 240 km wide, or 170 km for Liechtenstein, so tiny countries still show their surroundings. Countries without land borders get a wider frame where needed, so that other land is visible.
- **Circle:** drawn around a country smaller than 12 units in the 300 × 200 viewBox.
- **Names:** the country's name is bold, in `--on-accent`. Neighbours use `--text`. Each name is placed on its country or, where it doesn't fit, beside it. Names don't overlap. A line joins a name to a neighbour too small to hold it, such as Andorra. Bosnia and Herzegovina, North Macedonia and United Kingdom take two lines. An outline in the colour behind the name keeps it readable over borders. The files set no font size: it comes from the page. Russia, with 14 neighbours, uses 80% of that size.
- **Size:** outlines are simplified and cut at the frame, to keep every file under 60 KB.

## 4. HTML structure (`index.html`)

Inside `.card`, the existing content moves into the front, and the back follows it:

```html
<article class="card" aria-live="polite">
  <div id="card-front" class="side">
    <!-- #flag, #country-name and the facts, unchanged -->
    <button id="map-button" class="flip-button" type="button">Back</button>
  </div>
  <div id="card-back" class="side" inert>
    <h2 id="map-country-name"></h2>
    <svg id="country-map" class="map" viewBox="0 0 300 200" role="img" aria-label="">
      <use id="country-map-shape"></use>
    </svg>
    <dl><!-- Only the president, in specs/president/spec.md. --></dl>
    <button id="flag-button" class="flip-button" type="button">Front</button>
  </div>
</article>
```

After `#country-browser`, inside `#learn`, the hint has a version for touchscreens and one for a mouse:

```html
<p id="flip-hint" class="hint" aria-hidden="true">
  <span class="hint-tap" data-text="hintTap">Tap the card to turn it over</span>
  <span class="hint-click" data-text="hintClick">Click the card to turn it over</span>
</p>
```

It is `aria-hidden`, because screen readers use the buttons instead.

The side that isn't shown has the `inert` attribute.

`<use>` loads the file that its `href` points to, only when the country is shown. Unlike an `<img>`, it lets the map use the colour variables of the page, so it follows the theme.

## 5. Behaviour

### `js/flip.js`

A new module, imported by `js/app.js`. It knows nothing about countries.

| Export | Responsibility |
|---|---|
| `showSide(shown, other)` | Stop any running flip, and show one side at once by setting `inert` on the other. |
| `flip(shown, other, direction)` | Call `showSide()`, then animate the turn. With reduced motion, only call `showSide()`. |

The old side turns from 0° to 90° in 180 ms, and then the new side turns from -90° to 0° in another 180 ms. Going back to the flag turns the other way. It uses the Web Animations API, like the slide.

### `js/app.js`

| Function | Change |
|---|---|
| `render()` | Also calls `renderMap()`. It doesn't change the side that is showing, or the focus. |
| `showLearn()` | Calls `showSide(cardFront, cardBack)` before `render()`. |
| `renderMap(country)` | Set `#map-country-name`, the `href` of `#country-map-shape` to `{map}#map`, and the `aria-label` of `#country-map` to `Map of {name} and the surrounding area: {neighbours}`, or without the colon and the list when there are none. |
| `showMap()` | On click on `#map-button`: flip to the back and focus `#flag-button`. |
| `showFlag()` | On click on `#flag-button`: flip to the front and focus `#map-button`. |
| `turnCard(event)` | On click on `.card`: flip to the side that is hidden, without moving the focus, because a button that gets the focus from a script is shown. It does nothing when the click comes from `#map-button` or `#flag-button`, which turn the card themselves, or when the pointer moved more than 10 px between `pointerdown` and the click, which is a swipe, a drag or a text selection. |

The slide and the swipe work on both sides. The ghost of `js/slide.js` copies the side that was showing. How the back keeps its place on the screen is in [`specs/slide/spec.md`](../slide/spec.md).

### Scenario mapping

| Scenario in `map.feature` | Satisfied by |
|---|---|
| The back of each card shows the map with the names of the neighbours | `neighbours` and `map` in `COUNTRIES`, `renderMap()` → `#country-map` and its `aria-label` |
| The card turns over to the map and back to the flag | `turnCard()` → `flip()`, and `.flip-button` hidden from view |
| Each side of the card is as tall as its contents | `.card .side[inert]` in section 6, and `WHOLE` in `js/flip.js` |
| Tapping or clicking any part of the card turns it over | the click listener on `.card`, and `cursor: pointer` |
| Swiping changes the country without turning the card | the 10 px check in `turnCard()` |
| A hint below the card says how to turn it over | `#flip-hint`, `hintTap` and `hintClick` in `js/texts.js`, and the `pointer` media query in section 6 |
| A short swipe doesn't turn the card | the 10 px check in `turnCard()` |
| The next country shows the same side of the card | `move()` → `render()`, which leaves the side as it is |
| Learn always opens with a flag | `showLearn()` → `showSide()` |
| The card doesn't turn when my device asks for less motion | reduced motion check in `flip()` |
| The card turns over with the keyboard | native buttons, shown on `:focus-visible`, and the focus moves to the button on the new side |
| The country stands out from its neighbours | the `country`, `neighbour` and `land` paths, and the variables in section 6 |
| A country without land borders shows the nearest land | `neighbours: []` → label without a list, and the wider frame in section 3 |
| A tiny country is circled on its map | the circle in `assets/maps/va.svg` |
| The map follows the theme | `<use>` inherits the `--map-*` variables, which use `light-dark()` |
| The map fits on a small phone | `.map` is never wider than the card, and its names are larger under 480px |

## 6. Styling (`css/styles.css`)

| Variable | Light | Dark | Used for |
|---|---|---|---|
| `--map-sea` | `#e3ebf7` | `#151b28` | background of `.map` |
| `--map-land` | `#ffffff` | `#2b3447` | other land |
| `--map-neighbour` | `#b9c4d9` | `#4b5670` | neighbours |
| `--map-country` | `#2f5bea` | `#8aa4ff` | the country and the circle |
| `--map-line` | `#7c879d` | `#10141d` | borders and coasts |

- **Sides:** the card is as tall as the side shown, so the front ends at its own contents. The padding, background, corners and shadow move from `.card` to `.side`. A side with `inert` has `visibility: hidden`, and is `position: absolute` with no height and `overflow: clip`, so it makes neither the card nor the page longer. `flip()` shows it whole while it turns. The Learn screen is aligned to the top of the window, so the card doesn't move when its height changes.
- **Card:** `.card` has `cursor: pointer`.
- **Tap:** `-webkit-tap-highlight-color: transparent` on `.card`, so phones don't paint a blue box over the card when it is tapped.
- **Hint:** `.hint` is centred, 0.875rem, in `--muted`. `.hint-click` is shown only with `@media (pointer: fine)`, and `.hint-tap` only without it.
- **Buttons:** `.flip-button` is a pill in the accent colour. It is always `position: absolute`, so it takes no space. It is hidden from view with `clip-path: inset(50%)`, as the arrows on phones, except on `:focus-visible`: then it appears centred over the bottom of its side (`.side` is `position: relative`). Screen readers find it either way.
- **Map:** `.map` reaches the edges of the card, with `aspect-ratio: 3 / 2` and a 1px border above and below. It is styled by class, because the ghost has no ids.
- **Names:** `font-size` on `.map` is in map units, and the names inherit it: 10.5 units, or 13 under 480px. The names are then about 10px high on a 320px phone.

## 7. Accessibility

- The hidden side is `inert`, so it can't be focused or read aloud, and the focus follows the card when it turns.
- `prefers-reduced-motion` turns the flip off.
- The map has `role="img"` and a label that lists the neighbours, so nobody depends on the map or its colours.
- The country has a contrast of at least 3:1 with its neighbours, other land and the sea, in both themes.
