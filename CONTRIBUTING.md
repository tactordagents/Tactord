# Contributing

Use Node.js 22 and npm. Run `npm install`, then `npm run dev`.

Create a focused branch from main. Keep functional changes separate from design-only changes where practical. Before opening a pull request, run:

```sh
npm test
npm run typecheck
npm run build
```

For UI changes, check desktop and mobile layouts, keyboard navigation, reduced-motion behaviour, the preloader and workspace interaction. Describe what was tested and any limitations.

Do not add secrets, wallet credentials, or misleading claims about deployment, performance, audits, or network integrations. Preserve upstream attribution and the MIT license.
