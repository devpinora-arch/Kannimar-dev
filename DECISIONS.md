# DECISIONS: KANNIMAR AGRO PROCESSING PLATFORM

## 1. Architectural & Technology Decisions

### ADR-01: React 19 + Vite 8 Toolchain
- **Decision**: Scaffold the frontend using Vite 8 with React 19 and ECMAScript modules.
- **Rationale**: Delivers instant HMR, tiny production bundles, and full modern browser support without webpack overhead.
- **Status**: **ACCEPTED & IMPLEMENTED**

### ADR-02: Styling Architecture & Design Tokens
- **Decision**: Centralize all design tokens in root CSS custom properties (`index.css`), integrated with utility classes / Tailwind CSS variables.
- **Rationale**: Allows precise visual recreation of the reference screenshots (cream canvas, forest green headers, radiant orange CTAs, rounded cards) while maintaining accessibility and maintainability without uncontrolled framework overrides.
- **Status**: **ACCEPTED & PREPARED**

### ADR-03: Zero-Hallucination Content Policy
- **Decision**: Strictly prohibit fabricated founding years, fictitious factory capacities, unverified export statistics, or simulated customer achievements in copy and mock data.
- **Rationale**: Protects commercial credibility and legal compliance for enterprise B2B agro-export.
- **Status**: **ACCEPTED & ENFORCED**

### ADR-04: Certification Display Compliance
- **Decision**: All certification cards (FSSAI, ISO 22000, HACCP, Halal, Kosher, APEDA, Organic) must carry prominent `[Unverified - Development Data]` badges in development.
- **Rationale**: Ensures no premature or false compliance claims before client furnishes certified documentation.
- **Status**: **ACCEPTED & ENFORCED**

### ADR-05: Tool Verification Realism (Ralph Loop & CodeRabbit)
- **Decision**: Honestly document tool capabilities and availability. Do not invent successful executions of external systems (like CodeRabbit or external Ralph Loop daemons) if they are not installed locally.
- **Rationale**: Adhere strictly to the instruction: "Verify the actual GSD, Ralph Loop, and CodeRabbit configurations. If any tool is unavailable, document the limitation and continue using verified alternatives. Do not invent successful tool executions."
- **Alternative**: Use local `oxlint`, TypeScript compiler, strict acceptance criteria checklists, and atomic bounded tasks for equivalent rigor.
- **Status**: **ACCEPTED & ENFORCED**

### ADR-06: Ping Pages Integration Deferral
- **Decision**: Mark Ping Pages integration as strictly `[PENDING VERIFICATION]`.
- **Rationale**: Prevent architectural pollution or premature dependency bloat until exact vendor specifications and compatibility are confirmed.
- **Status**: **ACCEPTED & ENFORCED**

### ADR-07: Reference Screenshot Requirement Gate
- **Decision**: When proceeding to Stage 2 design system construction, if the 18 reference screenshots are not present in the workspace, stop and request them from the user before finalizing visual analysis.
- **Rationale**: Strict compliance with prompt: "Inspect the 18 KANNIMAR screenshots available in the workspace. If they are not available locally, stop and request the screenshot files."
- **Status**: **ACCEPTED & ACTIVE**
