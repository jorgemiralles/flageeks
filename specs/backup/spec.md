# Technical Specification: Backup link

**User story:** [`backup.feature`](./backup.feature)

**Builds on:** [`specs/progress/spec.md`](../progress/spec.md), [`specs/points/spec.md`](../points/spec.md) and [`specs/menu/spec.md`](../menu/spec.md). Only the changes are described here.

## 1. Overview

The levels and the points are only in the browser, and can be lost with the app. This feature puts them in a **link**, which the user keeps:

- **Save my progress**, in the menu, shows the link, to copy it or share it.
- **Opening the link** offers to restore the progress.
- **Restore my progress**, in the menu, does the same with a pasted link. The iPhone needs it: there, links open in Safari, which doesn't share its data with the app on the home screen.

The link has the progress of the moment when it was made. Restoring replaces the levels and the total of points of the profile in use, after asking. `saveText` and `restoreWarning` are functions that receive its name, which isn't in the link: see [`specs/profiles/spec.md`](../profiles/spec.md).

### The link

```
https://jorgemiralles.github.io/flageeks/#backup=1.340.it..fr.es.3
```

The code has 7 parts, separated by dots:

| Part | Example | Meaning |
|---|---|---|
| 1 | `1` | Version of the format |
| 2 | `340` | Total points |
| 3 to 6 | `it`, nothing, `fr`, `es` | Countries at level 0, 1, 2 and 3: their codes one after the other, in alphabetical order |
| 7 | `3` | How many countries there are, to notice a link that isn't whole |

The countries go by code, not by position, so a link works after countries are added. The address is that of the app itself, so it also works locally. With 195 flags it has at most about 460 characters. Browsers don't send the part after `#` to the server.

### Out of scope

Automatic copies, accounts, joining two progresses, the settings (language, theme, sound and timer), a QR code, and protecting the link: anyone with it can see the levels, but it has no personal data.

## 2. HTML structure (`index.html`)

In `#menu`, after `#settings`:

```html
<section id="backup" aria-labelledby="backup-title">
  <h2 id="backup-title" data-text="yourProgress">Your progress</h2>
  <p data-text="backupReason">Keep a link with your flags and points, in case you delete the app or change devices.</p>
  <button id="save-button" type="button" data-text="saveProgress">Save my progress</button>
  <button id="restore-button" type="button" data-text="restoreProgress">Restore my progress</button>
</section>
```

After `#level`, two windows, each with a title and a "Close" button like the others:

- `<dialog id="save">`: `#save-text`, `#save-link` (a read-only `<input>`), and `#save-buttons` with `#copy-button` and `#share-button`.
- `<dialog id="restore">`, with one of its two steps shown:
  - `<form id="restore-form">`: `#restore-box` to paste the link, with its label, `#restore-error` with `role="alert"`, and the button "Continue".
  - `<div id="restore-check">`: a `<table>` with the rows known, learning and total points, and the columns link and this device; a text; and `#restore-confirm`. The focus goes to this step, not to its button, so that a long press on Enter doesn't restore without looking.

## 3. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `yourProgress` | Your progress | Tu progreso |
| `backupReason` | Keep a link with your flags and points, in case you delete the app or change devices. | Guarda un enlace con tus banderas y tus puntos, por si borras la aplicación o cambias de dispositivo. |
| `saveProgress` | Save my progress | Guardar mi progreso |
| `restoreProgress` | Restore my progress | Recuperar mi progreso |
| `saveText` | Keep this link in a safe place, such as your notes. It has the progress of Ana until today: save a new one from time to time. | Guarda este enlace en un lugar seguro, como tus notas. Tiene el progreso de Ana hasta hoy: guarda uno nuevo de vez en cuando. |
| `saveNothing` | You don't have any progress to save yet. | Todavía no tienes ningún progreso que guardar. |
| `backupLink` | Link with your progress | Enlace con tu progreso |
| `copy`, `copied` | Copy, Copied | Copiar, Copiado |
| `share` | Share | Compartir |
| `pasteLink` | Paste the link that you saved. | Pega el enlace que guardaste. |
| `continue` | Continue | Continuar |
| `wrongLink` | This link doesn't have your progress. Copy it whole, and try again. | Este enlace no tiene tu progreso. Cópialo entero e inténtalo otra vez. |
| `inLink`, `onDevice` | Link, Here now | Enlace, Aquí |
| `totalPoints` | Total points | Puntos totales |
| `restoreWarning` | The progress of Ana will be replaced. | Se sustituirá el progreso de Ana. |
| `restore` | Restore | Recuperar |

`known` and `learning` are those of the progress feature.

## 4. Behaviour

### The link and the windows (`js/backup.js`, new)

It is added to `APP_FILES` in `sw.js`, and `APP_FILE_COUNT` in `tests/pwa.spec.js` goes up by one. `sw.js` already opens the app from an address with `#`.

| Function | Responsibility |
|---|---|
| `writeCode(levels, points)` | Return the code. |
| `readCode(text)` | Return `{ levels, points }` from a link or a code, or `null` when it isn't right: another version, a part that is missing or has other characters, a repeated country, or a different number of countries. Spaces around it are ignored. |
| `openSave()` | Show the link, or that there is nothing to save. The share button is hidden without `navigator.share`. |
| `copyLink()` | Copy the link with `navigator.clipboard`, and say it on the button. If it isn't allowed, select the link, so that the user can copy it. |
| `openRestore()` | Open the window with the box to paste the link. |
| `checkBackup(text)` | Show what the link has beside what the device has, or the error in the box. |
| `restore()` | Replace the levels and the points, close the window, and go to the home screen. |
| `openLink()` | At the start and on `hashchange`: when the address has `#backup=`, take the code out of it with `history.replaceState()`, go to the home screen, and call `checkBackup()`. |
| `onRestore(callback)` | Exported. Receive `showHome` from `js/app.js`, and call `openLink()`. |

### The other modules

| Function | Change |
|---|---|
| `getLevels()`, `replaceLevels(levels)` and `countFlags(levels)` in `js/progress.js`, new | Return the levels, replace and save them, and count the known flags and those being learnt. Levels of countries that aren't in `COUNTRIES` are kept, but not counted. |
| `getTotal()` and `replaceTotal(points)` in `js/points.js`, new | Return the total, and replace and save it, even with a lower one. |

### Scenario mapping

| Scenario in `backup.feature` | Satisfied by |
|---|---|
| The menu offers to save and to restore my progress | `#backup` |
| Saving my progress | `openSave()`, `writeCode()`, `copyLink()` |
| Sharing the link | `navigator.share()` |
| There is nothing to save | `openSave()` |
| Opening the link restores my progress | `openLink()`, `checkBackup()`, `restore()` |
| Pasting the link in the menu | `openRestore()`, `checkBackup()` |
| Changing my mind | only `restore()` changes the progress |
| The link isn't right | `readCode()` returns `null`, `#restore-error` |
| The link works in another version of the app | codes of countries in the link, `countFlags()` |
| Opening the link while I use the app | `hashchange`, `showHome()` |
| The backup works without a connection | `js/backup.js` in `APP_FILES` |
| The backup works when nothing can be saved | the `try`/`catch` of `js/progress.js` and `js/points.js` |
| The backup is in Spanish | section 3 |
| The backup works with the keyboard and with a screen reader | `<dialog>`, `<form>`, `role="alert"` |
| The backup fits on a small phone | section 5 |

## 5. Styling (`css/styles.css`)

- **Menu:** the section is a card like that of the settings, below it. "Save my progress" has the main colour and "Restore my progress" is lighter, one below the other and as wide as the card.
- **Windows:** like the level window. The link is in one line. In the table, the numbers are aligned to the right, and those of the link are in bold.
