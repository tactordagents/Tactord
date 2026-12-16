# Development roadmap

This roadmap describes development direction, not release dates or guarantees.

## Current foundation

- Template-derived React application and visual identity.
- Interactive local CRE allocation workspace.
- Type checking and Vite build workflow.
- GitHub Pages deployment workflow.

## Next engineering milestones (proposed)

1. Extract the allocation algorithm into a standalone pure module and add unit/property tests.
2. Define versioned intent and reservation types, deterministic conflict policies and error states.
3. Design an authenticated intent lifecycle, expiry and cancellation model.
4. Evaluate Robinhood Chain integration and smart-account interfaces in an appropriate test environment.
5. Develop test coverage for reservation integrity, failure recovery and concurrent requests.
6. Review the security model before any real-fund integration.

No deployed contract, audited protocol, or autonomous execution system is claimed by this roadmap.
