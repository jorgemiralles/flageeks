# Technical Specification: Profiles

**User story:** [`profiles.feature`](./profiles.feature)

**Builds on:** [`specs/progress/spec.md`](../progress/spec.md), [`specs/points/spec.md`](../points/spec.md), [`specs/menu/spec.md`](../menu/spec.md) and [`specs/backup/spec.md`](../backup/spec.md). Only the changes are described here.

## 1. Overview

Several people can use the app on the same device, each with a **profile**: a name, the levels of the flags and the total of points.

- A **button** in the top left corner of the home screen shows the profile in use.
- It opens the **Profiles window**, to change to another profile, add one, or rename or delete the one in use.
- The progress from before this feature is the first profile, called "Profile 1" until it gets a name.

The app opens with the last profile used, without asking.

### Out of scope

Accounts, passwords, profiles that go from one device to another by themselves, pictures, a ranking, and settings for each profile: the language, the theme, the sound and the timer belong to the device. Anyone who uses the device can open every profile.

## 2. Data (`localStorage`)

| Key | Value |
|---|---|
| `flageeks-profiles` | `{"current":2,"next":3,"list":[{"id":1,"name":""},{"id":2,"name":"Ana"}]}` |
| `flageeks-levels`, `flageeks-points` | The progress of profile 1: the same keys as before |
| `flageeks-levels-<id>`, `flageeks-points-<id>` | The progress of every other profile |

- Profile 1 keeps the old keys, so nothing has to be converted, and an older version of the app that is still saved on a device goes on working with it.
- An empty name is shown as "Profile 1", in the language of the app.
- `next` is the id of the next new profile. An id is never used again, so a new profile can't get the progress of a deleted one.
- Without the key, or when its value isn't right, there is one profile, with id 1 and no name.

## 3. HTML structure (`index.html`)

The first element of `#home`, before `#menu-button`:

```html
<button id="profile-button" type="button" aria-haspopup="dialog">
  <svg viewBox="0 0 24 24" aria-hidden="true"><!-- person --></svg>
  <span id="profile-name"></span>
</button>
```

After `#restore`, `<dialog id="profiles">`, with a title and a "Close" button like the other windows, and one of its three steps shown:

- `<div id="profiles-choice">`: `<ul id="profiles-list">`, with a `<button class="profile">` for each profile, with its name and its progress; and the buttons `#profile-add`, `#profile-rename` and `#profile-delete`.
- `<form id="profile-form">`: `#profile-box`, with its label and `maxlength="20"`, `#profile-error` with `role="alert"`, and the button `#profile-save`.
- `<div id="profile-check">`: `#profile-check-progress`, `#profile-check-text` and `#profile-delete-confirm`. The focus goes to this step, not to its button, so that a long press on Enter doesn't delete without looking.

The title is that of the step: "Profiles", "Add a profile", "Rename Ana" or "Delete Ana".

## 4. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `profiles` | Profiles | Perfiles |
| `firstProfile` | Profile 1 | Perfil 1 |
| `profileInUse(name)` | Profile: Ana | Perfil: Ana |
| `profileProgress(known, points)` | Known: 3 · Points: 90 | Aprendidas: 3 · Puntos: 90 |
| `addProfile` | Add a profile | Añadir un perfil |
| `renameProfile(name)` | Rename Ana | Cambiar el nombre de Ana |
| `deleteProfile(name)` | Delete Ana | Eliminar Ana |
| `profileNameLabel` | Name | Nombre |
| `saveName` | Save | Guardar |
| `nameEmpty` | Write a name. | Escribe un nombre. |
| `nameUsed` | There is already a profile with this name. | Ya hay un perfil con este nombre. |
| `deleteWarning(name)` | The flags and the points of Ana will be deleted from this device. You can't undo it. | Las banderas y los puntos de Ana se eliminarán de este dispositivo. No se puede deshacer. |
| `delete` | Delete | Eliminar |

`saveText` and `restoreWarning`, of the backup, are now functions that receive the name of the profile in use.

## 5. Behaviour

Two new modules, which are added to `APP_FILES` in `sw.js`, and `APP_FILE_COUNT` in `tests/pwa.spec.js` goes up by two. The data is apart from the window, because `js/progress.js` and `js/points.js` need the first, and the second needs them.

### The profiles (`js/profiles.js`, new)

It keeps the profile in use in memory, so each tab has its own. Before every change it reads the saved list again, because another tab can have changed it.

| Function | Responsibility |
|---|---|
| `getProfiles()` | Return the list. |
| `getProfileId()` | Return the id of the profile in use. |
| `getName(id)` | Return the name of a profile, by default the one in use, or "Profile 1" in the language of the app. |
| `keyOf(key, id)` | Return the storage key of a profile: the key itself for profile 1, and `<key>-<id>` for the others. |
| `useProfile(id)`, `addProfile(name)`, `renameProfile(name)`, `removeProfile()` | Change the list or the profile in use, and save it. Adding one uses it. Removing the one in use goes to the first one that is left. |
| `checkName(name, ownId)` | Return `"nameEmpty"`, `"nameUsed"` or nothing. Capital letters make no difference, and a profile can keep its own name. |
| `onProfilesChange(callback)` | On the `storage` event of another tab, call the function, and say whether the profile in use here is no longer in the list. Then the first one takes its place. |

### The window (`js/profile-window.js`, new)

| Function | Responsibility |
|---|---|
| `showProfile()` | Exported. Write the name on `#profile-button`, with `profileInUse` as its `aria-label`. |
| `openProfiles()` | Show the list, with `aria-pressed` on the profile in use and the focus on it. Without a second profile, `#profile-delete` is hidden. |
| `showStep(step, text, focused)` | Show one step with its title, and move the focus into it. |
| `saveName()` | Remove the spaces that are left over in the name, check it, and add or rename the profile. |
| `deleteProfile()` | Remove the profile, its levels and its total. |
| `onProfile(callback)` | Exported. Receive the function of `js/app.js` that starts again with a profile, `startProfile()`. |

A name and a figure are written with `textContent`, like everything else.

### The other modules

| Module | Change |
|---|---|
| `js/progress.js` | The levels in memory are kept by profile id. `getLevels(id)` returns those of any profile, by default the one in use, and `removeLevels(id)` deletes them. |
| `js/points.js` | The same for the total, with `getTotal(id)` and `removeTotal(id)`. |
| `js/backup.js` | The texts have the name of the profile in use. The link and its format don't change. |
| `js/app.js` | `showHome()` calls `showProfile()`. After a change of profile, Learn goes back to the first card, the continents of Learn and of the quiz are removed, and `showHome()` runs. |

### Scenario mapping

| Scenario in `profiles.feature` | Satisfied by |
|---|---|
| My progress is the first profile | `keyOf()`, `firstProfile` |
| Adding a profile | `openProfiles()`, `addProfile()` |
| Changing to another profile | `useProfile()`, `onProfile()` |
| Each profile has its own progress | `keyOf()`, levels and total by id |
| Learn and the quiz start again for each profile | `onProfile()` in `js/app.js` |
| The settings are the same for all the profiles | their keys have no id |
| The app remembers the profile | `current` in `flageeks-profiles` |
| Changing the name of a profile | `renameProfile()` |
| The name isn't right | `checkName()`, `#profile-error` |
| Names are short | `maxlength` |
| Deleting a profile | `#profile-check`, `removeProfile()`, `removeLevels()`, `removeTotal()` |
| The only profile can't be deleted | `openProfiles()` |
| Changing my mind | only `#profile-delete-confirm` deletes |
| The link has the progress of the profile in use | `getLevels()` and `getTotal()` without an id, `restoreWarning` |
| The app is open twice | the profile in memory, `onProfilesChange()` |
| The profiles work without a connection | both modules in `APP_FILES` |
| The profiles work when nothing can be saved | the list, the levels and the totals in memory |
| The profiles are in Spanish | section 4 |
| The profiles work with the keyboard and with a screen reader | `<dialog>`, `<form>`, `aria-label`, `role="alert"` |
| The profiles fit on a small phone | section 6 |

## 6. Styling (`css/styles.css`)

- **Button:** 44px high, `1rem` from the top and left edges, in the colours and with the shadow of the menu button. It is never wider than the space that the menu button leaves, and a longer name ends in "…".
- **Home screen:** it has `3rem` of space at the top, so that the button never covers the title when the window is short. Under 480px, the title is `2.5rem`, and the spaces below the title, the tagline and the buttons are smaller, so that the page stays almost as long as before.
- **Window:** like those of the backup. The profiles look like the options of the level window, with the progress below the name. With many profiles, the window scrolls.
- **Buttons:** "Add a profile" has the main colour, "Rename" is lighter, and both buttons to delete have the `--wrong` colour.
