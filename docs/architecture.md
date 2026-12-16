# Architecture

Tactord explores the coordination of autonomous financial intents competing for finite resources. The intended settlement environment is Robinhood Chain.

## Conceptual pipeline

```mermaid
flowchart LR
    A[Agent intents] --> B[Intent engine]
    B --> C[Resource ledger]
    C --> D[Conflict resolver]
    D --> E[Execution coordinator]
    E --> F[Proposed settlement layer]
```

| Layer | Proposed responsibility |
| --- | --- |
| Intent engine | Validate structured requests, expiry, priorities and dependencies against policy. |
| Resource ledger | Reserve available capacity; track committed and released resources. |
| Conflict resolver | Evaluate competing requests and decide whether to defer, reorder or partially allocate. |
| Execution coordinator | Recheck authorisation and state before sequencing eligible actions. |

This is a target architecture, not a diagram of deployed infrastructure. In the current browser implementation the workspace delegates allocation to the pinned Tactord SDK and CRE core, using an in-memory ordered budget algorithm. There is no persistent ledger, external agent process, signed intent, wallet connection, transaction submission, or verified settlement.

## Frontend

React 18, TypeScript, Vite and Tailwind CSS 4 provide the application scaffold. The template component contains the animated interface, explanatory diagrams, FAQ and local workspace. The visual intent queue is separate from the allocation workspace; its approval interaction does not authorise a financial action.

## Future enforcement requirements

A production design would need authenticated intents, replay protection, atomic reservation updates, policy validation, expiry and release handling, state reconciliation, transaction failure handling and an independently reviewed security model.
