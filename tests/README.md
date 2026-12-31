# Site tests

**English** | [Português](README.pt-BR.md)

From the root of the repository, run `python -m http.server 4173 --bind 127.0.0.1 --directory site` to view the page. Check `http://127.0.0.1:4173/?lang=en` and `http://127.0.0.1:4173/?lang=pt`. The demo editor, the agent and the terminal run locally. The agent and terminal answers are simulated.

## Automated tests

With Node.js and Python 3 on your PATH, run these commands in the `tests` folder.

```sh
npm ci
npx playwright install --only-shell chromium firefox webkit
npm test
```

Playwright starts a local server if needed. The suite covers desktop Firefox, Chromium with a Pixel 7 profile and WebKit with an iPhone 13 profile. To run a single project, use `npm test -- --project=webkit`.

To test the published page instead, set `SITE_URL=https://koda-editor.vercel.app`.

CI also opens native Safari on macOS. To reproduce that on a Mac, turn on remote automation in Safari, install `selenium==4.38.0` in a virtual environment and run `python safari.py`. The test starts its own server on the loopback interface.

## Physical device

The mobile profiles do not cover the virtual keyboard or how the browser bars behave on a real device. On an Android phone connected over USB with debugging authorized, use `adb reverse tcp:4173 tcp:4173` and open `http://127.0.0.1:4173`. When you finish, remove the redirect with `adb reverse --remove tcp:4173`.

- Scroll to "You stop, it stops." Check that the title sits below the menu and that nothing overlaps the editor in both orientations.
- Open the globe, change the language and reload the page. Check the section menu.
- Tap the code, type with accents, delete and close the keyboard. Try dragging the sidebar and the divider between window and terminal.
- Scroll to the send review. Check that the question stays on the computer until you tap Send.

## Publishing

See [docs/publicacao.md](../docs/publicacao.md) (in Portuguese). The test workflow does not publish the site.
