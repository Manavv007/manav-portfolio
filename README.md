# Manav Bhavsar · Engineering portfolio

![Portfolio preview](preview.jpg)

An interactive collection of AI and backend projects. Explore S.A.R.A.L., NeedGrid, the ExaAI screening agent and the OpenCode orchestration workflow.

## Run locally

Use Node.js 20+ and Python 3. No npm packages are required.

```sh
node build.mjs
python -m http.server 8000 --directory dist
```

Open http://localhost:8000. Edit the source files in the repository root and rebuild to preview changes.

## Deploy

Import this repository in Vercel using the repository root. The included vercel.json runs the static build and publishes dist. The build uses the production hostname for social previews when available.

## Design

Three Blender-rendered sculptures, an orbital pointer, keyboard-accessible project dialogs and optional synthesized audio. Motion responds to the reduced-motion preference. Inter and DM Mono are bundled with their SIL Open Font Licenses.
