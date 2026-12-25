# Technical Specification: Oceanian Countries

**User story:** [`oceania.feature`](./oceania.feature)

**Builds on:** [`specs/asia/spec.md`](../asia/spec.md), built at the same time, and the specs that it links to. Only the changes are described here.

## 1. Overview

This feature adds the **14 countries of Oceania** to Learn, after the Asian ones, for a total of 195 countries. Each one has everything that the other cards have, in English and in Spanish.

### Which countries

The 14 members of the United Nations in Oceania: Australia, New Zealand and twelve island states.

### Out of scope

- The Cook Islands and Niue, which govern themselves in free association with New Zealand and aren't members of the United Nations.
- Territories such as New Caledonia, French Polynesia and Guam. [`specs/territories/spec.md`](../territories/spec.md) shows them on the card of their country.

## 2. Data model (`js/countries.js`)

No new fields. The countries go after Yemen, in alphabetical order by `name`, with the values in the tables of `oceania.feature`.

| Field | Change |
|---|---|
| `continent` | `"Oceania"`, a new value, in all of them. |
| `neighbours` | Empty in all of them, except Papua New Guinea, which borders Indonesia. |
| `headOfState` | Charles III in Australia, New Zealand, Papua New Guinea, Solomon Islands and Tuvalu, with the photo of the United Kingdom. Left out where the president leads the government. |
| `famous` | Has only the roles with somebody. |

### Choices in the data

| Country | Choice |
|---|---|
| Nauru | It has no official capital. Yaren, the district of its government, is shown. |
| Kiribati | The capital is Tarawa, the atoll where the government is. |
| Samoa | The head of state has the Samoan title, "O le Ao o le Malo", in both languages. |

### Sources

The same as in [`specs/asia/spec.md`](../asia/spec.md).

## 3. Flags

One file per new country, made as in section 3 of the Europe spec, from flag-icons 7.9.0.

## 4. Maps (`tools/maps.py`)

- `nearby()`: the part of the world around a country can cross the 180th meridian, so Fiji, Kiribati, New Zealand and Tuvalu are drawn in one piece.
- `dots`, a new setting: the islands that would be smaller than a dot are drawn as one, in their place. It is the radius of the dots. On the maps of peoples, they have an outline in `--muted`, to be seen in the dark theme. Kiribati, the Marshall Islands, Micronesia, Palau, Tuvalu and the Maldives have it.
- `SETTINGS`: the islands of Kiribati, the Marshall Islands, Micronesia, Palau, the Solomon Islands, Tonga, Tuvalu and Vanuatu are in the frame together, with the name beside them.

## 5. Behaviour

The modules in `js/` and the page don't change for this story, only the data.

### Scenario mapping

| Scenario in `oceania.feature` | Satisfied by |
|---|---|
| The islands across the 180th meridian are on the map together | `nearby()` in `tools/maps.py` |
| The other scenarios | the same as those of `asia.feature`, in [`specs/asia/spec.md`](../asia/spec.md) |

### Tests

The same as in [`specs/asia/spec.md`](../asia/spec.md).
