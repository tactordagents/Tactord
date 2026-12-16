# Coordinated Resource Execution

## Current local model

The workspace uses the shared CRE engine through the pinned SDK. The UI adapter maps its priority choices to engine priorities and maps results back to the original agent rows.

The workspace illustrates allocation of a shared budget to four sample roles: Treasury, Liquidity, Payment and Rebalance. Inputs are whole units clamped to 0–1,000,000. Inputs are local and editable.

The algorithm processes requests in the selected priority order: Treasury first (default ordering), Payments first, or smallest request first. If a request fits, it receives its full requested amount. Otherwise it receives the remaining capacity only if partial allocation is enabled; if not, it receives zero.

```text
remaining = balance
for each request in priority order:
    if request <= remaining:
        allocation = request
    else:
        allocation = remaining if partial else 0
    remaining = remaining - allocation
```

## Example

Default inputs and Treasury-first priority with partial allocation enabled:

| Role | Requested | Allocated | Deferred |
| --- | ---: | ---: | ---: |
| Treasury | 4,000 | 4,000 | 0 |
| Liquidity | 3,500 | 3,500 | 0 |
| Payment | 2,000 | 2,000 | 0 |
| Rebalance | 3,000 | 500 | 2,500 |
| Total | 12,500 | 10,000 | 2,500 |

Available budget: 10,000 units. Remaining: 0 units.

## Model properties

For valid non-negative inputs, total allocation is at most the starting budget, each allocation is bounded by its request, and remaining capacity is non-negative. Given identical inputs and ordering, the model computes the same result.

The model does not establish optimal allocation, fair scheduling, time-dependent policy enforcement, atomic onchain execution, or protection from external state changes. It is not a token pricing or yield model.

## Proposed extension

Structured intents, reservation identifiers, expiry, authenticated principals, per-intent partial-allocation permission, explicit dependencies, settlement adapters and audit events remain future engineering work.
