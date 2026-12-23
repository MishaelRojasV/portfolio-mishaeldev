---
name: create-feature
description: Create a new portfolio feature following the project's Feature-Based and Hexagonal Architecture conventions. Use when adding a new functional module to the portfolio.
---

# Project Architecture Reference

Before creating a feature, read the architecture
and dependency rules defined in the root AGENTS.md.

AGENTS.md is the single source of truth for
project-wide architecture conventions.

This Skill defines the workflow for creating features.
It does not override project architecture rules.

# Create Feature Workflow

## 1. Understand the Requirement

Before creating files:

1. Understand the purpose of the new feature.
2. Identify its responsibilities.
3. Determine whether it contains business logic,
   data management or only presentation.
4. Inspect existing features for patterns only.
   Do not import from other features or copy their internals.
5. Check the project's AGENTS.md instructions.

Do not modify files before understanding the requirement.

## 2. Choose the Architecture

Use Feature-Based Architecture as the default structure.

Evaluate whether Hexagonal Architecture is necessary.

### Public API and Composition

Before creating a feature:

1. Identify which parts of the feature its actual consumers need.
2. Expose only those parts through a clear public API.
3. Keep internal implementation files private to the feature and
   do not expose infrastructure adapters or repositories.
4. Use a public entry point such as `index.ts` only when the feature
   has external consumers or when it reinforces the architectural
   boundary. It is not mandatory for every feature.
5. Do not import internal files from another feature, including
   type-only imports.
6. If the feature uses Hexagonal Architecture and needs wiring,
   resolve it inside the feature through a dedicated composition
   module outside `domain/`, `application/` and `presentation/`.
   Expose only ready-to-use composed objects or factories through
   the feature's public API.
7. `app/` must consume features only through their public API and
   must not import the composition module or feature internals.
8. Add a Composition Root only when that wiring is needed.
   Hexagonal layers and Composition Root rules apply only to
   features that actually use Hexagonal Architecture.
9. For simple static presentation features, avoid adding
   ports, repositories, architectural layers or wiring without
   a concrete reason.

### Simple Features

For presentation-only features, prefer:

feature-name/
└── presentation/
    └── components/

Do not create unnecessary layers.

### Complex Features

When justified, use:

feature-name/
├── domain/
│   └── entities/
├── application/
│   ├── ports/
│   └── use-cases/
├── infrastructure/
│   ├── data/
│   └── repositories/
└── presentation/
    └── components/

Only create the directories and files required
by the actual functionality.

## 3. Respect Dependency Rules

- Features must not depend on other features, including their
  public API and type-only imports.
- Features can use shared resources.
- Hexagonal layer rules apply only to features that use
  Hexagonal Architecture. Simple features must not create
  unnecessary layers.
- Domain must remain independent of React, Next.js and
  infrastructure.
- Application defines use cases and required ports and must
  remain independent of React, Next.js, presentation and
  infrastructure.
- Infrastructure implements application ports and must not
  depend on presentation.
- Presentation handles the user interface and must not import
  infrastructure.
- App is responsible for routing and page composition and must
  import features only through their public API.
- Define the feature's public API from its actual consumers.
- Do not import internal implementation files from another
  feature, including deep or type-only imports.
- Do not expose internal implementation details or create
  barrel files without a clear need.
- Dependencies must be acyclic. Do not create circular imports
  between files, modules, layers or features.
- Composition wiring must stay outside `domain/`, `application/`
  and `presentation/`. Only a feature using Hexagonal Architecture
  with a real wiring need should have a Composition Root.

## 4. Next.js and React

Before implementing Next.js functionality:

1. Identify the relevant Next.js API or convention.
2. Read the corresponding local documentation
  inside node_modules/next/dist/docs/.
3. Verify compatibility with the installed version.

React guidelines:

- Prefer Server Components.
- Use Client Components only when necessary.
- Avoid unnecessary "use client" directives.
- Use functional components.
- Maintain strict TypeScript typing.
- Avoid the any type.

## 5. Implementation Plan

Before implementing a feature involving multiple files:

1. Present the proposed folder structure.
2. Explain the responsibility of each file.
3. Explain why the selected architecture is appropriate.
4. Identify existing components or utilities that can be reused.
5. Identify the feature's public API, its real consumers and
   whether an `index.ts` entry point is needed.
6. If Hexagonal Architecture is used, identify where the
   Composition Root lives inside the feature or explain why
   no wiring is needed.
7. State that `AGENTS.md` will be updated if a new feature is added.
8. Wait for approval before implementation.

For simple, explicitly authorized changes,
avoid unnecessary planning overhead.

## 6. Implementation

During implementation:

- Follow existing project conventions.
- Keep components focused.
- Separate presentation from business logic.
- Avoid duplicated code.
- Avoid unnecessary abstractions.
- Do not introduce dependencies without approval.
- Do not modify unrelated features.
- Update the canonical feature list in `AGENTS.md` (section 3)
  when a new feature is added.
- Do not import internal files from other features, create deep
  imports or introduce circular dependencies.
- Do not add Hexagonal layers or a Composition Root unless the
  feature actually needs them.
- Expose composed objects only through the feature's public API.

## 7. Validation

After implementation:

1. Run the relevant lint validation.
2. Run TypeScript validation when appropriate.
3. Run the production build when appropriate.
4. Report any errors.
5. Explain the files created or modified.
6. Summarize important architectural decisions.

Architecture boundary checks:

- Confirm that `app/` and any external consumer import the
  feature only through its public API.
- Confirm there are no deep imports into internal files and no
  imports between features, including type-only imports.
- Confirm that dependencies are acyclic and no circular imports
  were introduced.
- Confirm that `index.ts` exists only when there are real
  consumers or when it reinforces the architectural boundary.
- Confirm that public exports do not expose infrastructure
  adapters, repositories or other implementation details.
- Confirm that Hexagonal layers and a Composition Root exist only
  when justified, with wiring kept outside `domain/`,
  `application/` and `presentation/`.
- Confirm that the canonical feature list in `AGENTS.md` was
  updated if a new feature was added.
- State how each check was performed if it was done by static
  inspection rather than by an automated validation.

Never claim that a validation succeeded
without actually executing it.

## 8. Developer Learning

The developer is learning Next.js and React.

Explain:

- Why the selected architecture is appropriate.
- What each important file is responsible for.
- How the public API and Composition Root boundaries are enforced.
- Which Next.js and React concepts are involved.
- Why Server or Client Components are used.

Prioritize understanding over generating code.