# Technical Specification: Profiles

**User story:** [`profiles.feature`](./profiles.feature)

**Builds on:** [`specs/progress/spec.md`](../progress/spec.md), [`specs/points/spec.md`](../points/spec.md), [`specs/menu/spec.md`](../menu/spec.md) and [`specs/backup/spec.md`](../backup/spec.md). Only the changes are described here.

## 1. Overview

Several people can use the app on the same device, each with a **profile**: a name, an avatar, the levels of the flags and the total of points.

- A **button** in the top left corner of the home screen shows the avatar and the name of the profile in use.
- It opens the **Profiles window**, to change to another profile, add one, or edit or delete the one in use.
- The progress from before this feature is the first profile, called "Profile 1" until it gets a name.
- An **avatar** is one of 25 drawings that come with the app: the icon of a person, which is the one of a profile that hasn't chosen, 11 animals, 9 magic characters, of which 6 are wizards, and 4 magic objects. Two profiles can have the same one.

The app opens with the last profile used, without asking.

### Out of scope

Accounts, passwords, profiles that go from one device to another by themselves, photos and other pictures of the user as an avatar, avatars in the backup link, a ranking, and settings for each profile: the language, the theme, the sound and the timer belong to the device. Anyone who uses the device can open every profile.

## 2. Data (`localStorage`)

| Key | Value |
|---|---|
| `flageeks-profiles` | `{"current":2,"next":3,"list":[{"id":1,"name":""},{"id":2,"name":"Ana","avatar":"fox"}]}` |
| `flageeks-levels`, `flageeks-points` | The progress of profile 1: the same keys as before |
| `flageeks-levels-<id>`, `flageeks-points-<id>` | The progress of every other profile |

- Profile 1 keeps the old keys, so nothing has to be converted, and an older version of the app that is still saved on a device goes on working with it.
- An empty name is shown as "Profile 1", in the language of the app.
- `avatar` is the name of a drawing. Without it, or with one that this version doesn't have, the profile shows the icon of a person. Older versions of the app ignore it and keep it.
- `next` is the id of the next new profile. An id is never used again, so a new profile can't get the progress of a deleted one.
- Without the key, or when its value isn't right, there is one profile, with id 1 and no name.

### The drawings (`index.html`)

A hidden `<svg>` at the end of the page has a `<symbol>` for each avatar, with a `viewBox` of `0 0 48 48` and the id `avatar-<name>`. The names are `person`, `fox`, `cat`, `panda`, `lion`, `koala`, `frog`, `penguin`, `owl`, `rabbit`, `elephant`, `octopus`, `wizard`, `wizard-red`, `wizard-purple`, `wizard-orange`, `wizard-green`, `wizard-pink`, `witch`, `dragon`, `unicorn`, `potion`, `cauldron`, `crystal` and `book`. They were drawn for this app, so they need no licence. The magic ones are original designs, not the characters or the objects of a book or a film, because the app is public. The six wizards have the same hat, brim and face, and differ in the colours, the pattern of the hat and the shape of the beard.

- Each drawing, except the person, is on a disc of its own colour, so it looks the same in both themes. The colours are in the drawings, as in the flags. The person uses `currentColor`.
- The page shows them with `<use href="#avatar-fox">`. They aren't in a file of their own, because on the first visit it would wait for the flags and the maps that are being saved, and the avatars would be blank for seconds.

## 3. HTML structure (`index.html`)

The first element of `#home`, before `#menu-button`:

```html
<button id="profile-button" type="button" aria-haspopup="dialog">
  <svg class="avatar" aria-hidden="true"><use id="profile-avatar"></use></svg>
  <span id="profile-name"></span>
</button>
```

After `#restore`, `<dialog id="profiles">`, with a title and a "Close" button like the other windows, and one of its three steps shown:

- `<div id="profiles-choice">`: `<ul id="profiles-list">`, with a `<button class="profile">` for each profile, with its avatar, its name and its progress; and the buttons `#profile-add`, `#profile-rename` and `#profile-delete`.
- `<form id="profile-form">`: `<fieldset id="avatar-options">`, with a `<legend>` and a radio button, `name="avatar"`, for each avatar; `#profile-box`, with its label and `maxlength="20"`, `#profile-error` with `role="alert"`, and the button `#profile-save`.
- `<div id="profile-check">`: `#profile-check-progress`, `#profile-check-text` and `#profile-delete-confirm`. The focus goes to this step, not to its button, so that a long press on Enter doesn't delete without looking.

The title is that of the step: "Profiles", "Add a profile", "Edit Ana" or "Delete Ana".

## 4. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `profiles` | Profiles | Perfiles |
| `firstProfile` | Profile 1 | Perfil 1 |
| `profileInUse(name)` | Profile: Ana | Perfil: Ana |
| `profileProgress(known, points)` | Known: 3 · Points: 90 | Aprendidas: 3 · Puntos: 90 |
| `addProfile` | Add a profile | Añadir un perfil |
| `editProfile(name)`, instead of `renameProfile` | Edit Ana | Editar Ana |
| `avatar` | Avatar | Avatar |
| `avatars.person` | Person | Persona |
| `avatars.fox` | Fox | Zorro |
| `avatars.cat` | Cat | Gato |
| `avatars.panda` | Panda | Panda |
| `avatars.lion` | Lion | León |
| `avatars.koala` | Koala | Koala |
| `avatars.frog` | Frog | Rana |
| `avatars.penguin` | Penguin | Pingüino |
| `avatars.owl` | Owl | Búho |
| `avatars.rabbit` | Rabbit | Conejo |
| `avatars.elephant` | Elephant | Elefante |
| `avatars.octopus` | Octopus | Pulpo |
| `avatars.wizard` | Wizard | Mago |
| `avatars["wizard-red"]` | Wizard with a red hat | Mago con sombrero rojo |
| `avatars["wizard-purple"]` | Wizard with a purple hat | Mago con sombrero morado |
| `avatars["wizard-orange"]` | Wizard with an orange hat | Mago con sombrero naranja |
| `avatars["wizard-green"]` | Wizard with a green hat | Mago con sombrero verde |
| `avatars["wizard-pink"]` | Wizard with a pink hat | Mago con sombrero rosa |
| `avatars.witch` | Witch | Bruja |
| `avatars.dragon` | Dragon | Dragón |
| `avatars.unicorn` | Unicorn | Unicornio |
| `avatars.potion` | Potion | Poción |
| `avatars.cauldron` | Cauldron | Caldero |
| `avatars.crystal` | Crystal ball | Bola de cristal |
| `avatars.book` | Spell book | Libro de hechizos |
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
| `AVATARS` | The names of the avatars, in the order in which they are shown. |
| `getAvatar(id)` | Return the avatar of a profile, by default the one in use, or `"person"`. |
| `keyOf(key, id)` | Return the storage key of a profile: the key itself for profile 1, and `<key>-<id>` for the others. |
| `useProfile(id)`, `addProfile(name, avatar)`, `editProfile(name, avatar)`, `removeProfile()` | Change the list or the profile in use, and save it. Adding one uses it. Removing the one in use goes to the first one that is left. |
| `checkName(name, ownId)` | Return `"nameEmpty"`, `"nameUsed"` or nothing. Capital letters make no difference, and a profile can keep its own name. |
| `onProfilesChange(callback)` | On the `storage` event of another tab, call the function, and say whether the profile in use here is no longer in the list. Then the first one takes its place. |

### The window (`js/profile-window.js`, new)

| Function | Responsibility |
|---|---|
| `showProfile()` | Exported. Write the name and show the avatar on `#profile-button`, with `profileInUse` as its `aria-label`. |
| `openProfiles()` | Show the list, with `aria-pressed` on the profile in use and the focus on it. Without a second profile, `#profile-delete` is hidden. |
| `showStep(step, text, focused)` | Show one step with its title, and move the focus into it. |
| `openForm(isAdding)` | Show the avatars, with that of the profile chosen, or the person for a new one, and the name. The focus goes to the chosen avatar, not to the name, so that the keyboard of a phone doesn't cover the avatars. |
| `saveProfile()` | Remove the spaces that are left over in the name, check it, and add or change the profile, with the avatar. |
| `deleteProfile()` | Remove the profile, its levels and its total. |
| `onProfile(callback)` | Exported. Receive the function of `js/app.js` that starts again with a profile, `startProfile()`. |

A name and a figure are written with `textContent`, like everything else.

### The other modules

| Module | Change |
|---|---|
| `js/progress.js` | The levels in memory are kept by profile id. `getLevels(id)` returns those of any profile, by default the one in use, and `removeLevels(id)` deletes them. |
| `js/points.js` | The same for the total, with `getTotal(id)` and `removeTotal(id)`. |
| `js/backup.js` | The texts have the name of the profile in use. The link and its format don't change. |
| `js/app.js` | `showHome()` calls `showProfile()`. After a change of profile, Learn goes back to the first card, the choice of Learn and the continent of the quiz are removed, and `showHome()` runs. |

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
| Choosing an avatar for a new profile | `openForm()`, `addProfile()`, `showProfile()` |
| Changing the avatar of a profile | `openForm()`, `editProfile()` |
| A profile without an avatar | `getAvatar()` |
| Going back to the icon of a person | `person` in `AVATARS` |
| Two profiles can have the same avatar | `checkName()` looks only at the names |
| Each wizard is different | a `<symbol>` for each one |
| The app remembers the avatar | `avatar` in `flageeks-profiles` |
| An avatar isn't changed until I save it | only `saveProfile()` changes the profile |
| Changing the name of a profile | `editProfile()` |
| The name isn't right | `checkName()`, `#profile-error` |
| Names are short | `maxlength` |
| Deleting a profile | `#profile-check`, `removeProfile()`, `removeLevels()`, `removeTotal()` |
| The only profile can't be deleted | `openProfiles()` |
| Changing my mind | only `#profile-delete-confirm` deletes |
| The link has the progress of the profile in use | `getLevels()` and `getTotal()` without an id, `restoreWarning` |
| The app is open twice | the profile in memory, `onProfilesChange()` |
| The profiles work without a connection | both modules in `APP_FILES`, the drawings in `index.html` |
| The profiles work when nothing can be saved | the list, the levels and the totals in memory |
| The profiles are in Spanish | section 4 |
| The profiles work with the keyboard and with a screen reader | `<dialog>`, `<form>`, `aria-label`, `role="alert"` |
| The avatars work with the keyboard and with a screen reader | `<fieldset>`, radio buttons with an `aria-label` |
| The avatars follow the theme | the disc of each drawing, `currentColor`, section 6 |
| The profiles fit on a small phone | section 6 |

## 6. Styling (`css/styles.css`)

- **Button:** 44px high, `1rem` from the top and left edges, in the colours and with the shadow of the menu button. It is never wider than the space that the menu button leaves, and a longer name ends in "…".
- **Home screen:** it has `3rem` of space at the top, so that the button never covers the title when the window is short. Under 480px, the title is `2.5rem`, and the spaces below the title, the tagline and the buttons are smaller, so that the page stays almost as long as before.
- **Window:** like those of the backup. The profiles look like the options of the level window, with the progress below the name. With many profiles, the window scrolls.
- **Avatars:** 32px on the button of the home screen, 40px in the list, to the left of the name, and 38px in a grid of 5 columns in the form, where each option is at least 44px. The radio buttons cover their option and are transparent. The chosen one has a thick border in the colour `--right` and a tick in a corner, so it isn't shown only with a colour. The profile in use has the same tick on its avatar in the list, instead of the one before its name. In `profileProgress`, a no-break space keeps each figure with its word, so a long line breaks between the flags and the points.
- **Buttons:** "Add a profile" has the main colour, "Edit" is lighter, and both buttons to delete have the `--wrong` colour.
