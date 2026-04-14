# Contributing to ArbSight Core

Thanks for helping build ArbSight Core. This project is focused on
high-frequency arbitrage infrastructure, so contributions should be precise,
well-tested, and easy to reason about under ledger timing constraints.

## Setup

1. Install the Rust toolchain required by Soroban development.
2. Install Node.js 22+ and run `npm install` in the repository root.
3. Launch the scaffold with `npm run dev`.
4. Keep any new Rust modules, generated clients, and UI changes aligned.

## Coding Expectations

- Prefer explicit data flow over clever abstractions.
- Keep order book, graph, and execution logic separated by module boundaries.
- Name timing, slippage, and market assumptions clearly.
- Document any strategy behavior that could affect fills, safety, or latency.

## Testing Expectations

- Add or update unit tests for every behavioral change.
- Include deterministic tests for graph algorithms and path scoring.
- Add coverage for atomic execution, stale data, and transaction failure cases.
- Use fuzz or property-based tests when changes involve routing or state
  transitions.
- Run the relevant checks before opening a pull request.

## Scoped Issue Categories

Use these labels and scopes when filing work:

- `market/data` for order book ingestion, normalization, and caching.
- `market/graph` for route search, cycle handling, and path scoring.
- `execution/atomic` for transaction assembly, signing, and submission flow.
- `execution/latency` for performance tuning and hot-path optimization.
- `testing/unit` for deterministic algorithm and regression coverage.
- `testing/fuzz` for fuzzing and property-based validation.
- `docs/devex` for implementation notes and developer-facing guidance.
- `maintenance` for dependency updates, cleanup, and scaffold upkeep.

## Pull Request Guidance

- Link the issue or Wave item being addressed.
- Explain the market behavior, execution risk, and test coverage involved.
- Keep pull requests focused on one technical outcome.
- Do not merge changes without enough evidence that behavior is correct.
