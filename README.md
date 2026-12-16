<p align="center"><img src="public/tactord.svg" width="64" alt="Tactord logo"></p>

<h1 align="center">Tactord</h1>
<p align="center">Order in Every Action.</p>
<p align="center"><a href="https://tactord.com">Website</a> · <a href="https://x.com/TactordAgents">X</a> · <a href="docs/architecture.md">Architecture</a> · <a href="docs/cre.md">CRE model</a></p>

<p align="center"><a href="https://github.com/tactordagents/Tactord/actions/workflows/deploy-pages.yml"><img src="https://github.com/tactordagents/Tactord/actions/workflows/deploy-pages.yml/badge.svg?branch=main" alt="Build and deployment"></a></p>

---

## Token information

- Ticker: **$TACTORD**
- Token contract address (project-supplied): `0x1d0c2ed0b02d2e6660b3ca6dd5f983e98d2681f4`

This is the published token identifier, not a deployment address for the CRE reference contracts. The coordination workspace remains a local simulation.

## Overview

Tactord is a project exploring autonomous resource coordination infrastructure. Its proposed Coordinated Resource Execution (CRE) architecture addresses a shared-resource problem: independent financial agents can request more resources than are available, or propose actions that conflict with each other.

The current release is a React-based development preview with an interactive, deterministic allocation model powered by the pinned [Tactord SDK](https://github.com/tactordagents/sdk) and [CRE Core](https://github.com/tactordagents/core). Robinhood Chain is the intended settlement environment; this repository does not currently implement onchain settlement, autonomous agents, or wallet integration.

## Explore

| Component | Purpose | Status |
| --- | --- | --- |
| Interactive workspace | Allocate a finite resource budget across four example intents | Implemented locally |
| Intent queue | Visualise example intent states and an approval interaction | Illustrative |
| Intent engine | Normalise requests and evaluate policies | Proposed |
| Resource ledger | Track reservations and available capacity | Proposed |
| Conflict resolver | Evaluate competing intents and dependencies | Proposed |
| Execution coordinator | Authorise and sequence actions for settlement | Proposed |

## Development

Requirements: Node.js 22 (matching CI), npm.

```sh
npm install
npm run dev
```

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

The build output is generated in `dist/`. GitHub Pages deploys the Vite build from `main` through GitHub Actions.

## Repository structure

```text
src/
  components/ui/tactord-template.tsx   Landing page and CRE workspace
  lib/cre-workspace.js                 SDK adapter for the workspace
  App.tsx                              Application entry component
  main.tsx                             React bootstrap
  index.css                            Global styles
public/tactord.svg                     Brand mark
docs/                                  Technical documentation
.github/workflows/                     Build and deployment
```

## Ecosystem

[Core](https://github.com/tactordagents/core) · [SDK](https://github.com/tactordagents/sdk) · [MCP](https://github.com/tactordagents/mcp) · [Contracts](https://github.com/tactordagents/contracts) · [Spec](https://github.com/tactordagents/spec) · [Examples](https://github.com/tactordagents/examples)

## Documentation

- [Architecture and implementation boundaries](docs/architecture.md)
- [Coordinated Resource Execution: local model](docs/cre.md)
- [Development roadmap](docs/roadmap.md)
- [Contribution guide](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Changelog](CHANGELOG.md)

## Credits and license

The frontend adapts the Operations Agent Desk / Tessel Desk template by Kedhareswer Naidu. Its original motion and layout inform this implementation. See [LICENSE](LICENSE) for the retained MIT license notice.

The simulation is illustrative software, not a live financial execution service.
