<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio Project Instructions

## 1. Project Overview

This repository contains a personal professional portfolio.

The purpose of the application is to present:
- Professional profile.
- Work experience.
- Technical skills.
- Personal and professional projects.
- Contact information.

The application is frontend-only.

There is:
- No backend.
- No database.
- No authentication system.
- No external API dependency unless explicitly approved.

All portfolio content must initially come from local static data.

## 2. Technology Stack

The project uses:

- Next.js 16.
- React 19.
- TypeScript.
- Tailwind CSS 4.
- Docker.
- Node.js 24.

Do not introduce additional libraries or dependencies without
explaining their purpose and obtaining approval.

## 3. Architecture

The project follows a combination of:

- Feature-Based Architecture.
- Hexagonal Architecture, where justified.

The main source structure is:

src/
├── app/
├── features/
└── shared/

### App

The `app/` directory is responsible for Next.js routing,
layouts, metadata and page composition.

Keep business logic outside this directory.

### Features

The `features/` directory contains the application's
functional modules.

Current features:

- about
- experience
- projects
- skills
- contact

Update this list whenever a new feature is added.

Each feature should encapsulate its own components,
types, data and logic.

Use Hexagonal Architecture when it provides a real
separation of responsibilities.

Do not introduce unnecessary architectural layers.

### Shared

The `shared/` directory contains reusable resources
that can be used by multiple features.

Examples:

- Shared UI components.
- Layout components.
- Navigation components.
- Hooks.
- Utilities.
- Common types.
- Constants.

Avoid placing feature-specific logic in this directory.

## 4. Next.js and React Guidelines

Before implementing or modifying Next.js functionality:

1. Identify the relevant Next.js feature.
2. Read its documentation in the local Next.js documentation.
3. Verify that the proposed API is compatible with
   the installed Next.js version.
4. Explain important implementation decisions.

Local documentation:

`node_modules/next/dist/docs/`

Do not assume that APIs from older Next.js versions
are compatible with this project.

### React Components

- Use functional components.
- Prefer Server Components by default.
- Use Client Components only when browser APIs,
  state, effects or event handlers are required.
- Avoid adding `"use client"` unnecessarily.
- Keep components focused on a clear responsibility.
- Extract reusable components when appropriate.

### TypeScript

- Maintain strict typing.
- Avoid `any`.
- Prefer explicit and reusable types.
- Use the `@/` alias for imports from `src/`.

## 5. Styling Guidelines

The project uses Tailwind CSS 4.

- Prefer utility classes for component styling.
- Use global CSS only for genuinely global styles.
- Maintain consistent spacing, typography and colors.
- Avoid duplicating styles.
- Do not introduce another CSS framework.

## 6. Code Quality

All implementations must prioritize:

- Readability.
- Maintainability.
- Separation of responsibilities.
- Reusability when justified.
- Simple solutions over unnecessary complexity.

Do not create abstractions without a clear benefit.

Do not duplicate existing functionality.

Do not leave unused imports, variables or components.

## 7. Docker Guidelines

Docker is part of the project's development
and production workflow.

The repository contains separate configurations
for development and production.

Do not modify Docker files unless the task requires it.

Before proposing Docker changes:

1. Explain the reason for the modification.
2. Identify its impact on development and production.
3. Preserve existing working configurations.
4. Avoid affecting unrelated containers, images
   or volumes.

Never execute global cleanup commands such as
`docker system prune` or `docker volume prune`
without explicit authorization.

## 8. AI Agent Working Rules

Before implementing a task:

1. Understand the requirement.
2. Inspect the relevant existing files.
3. Review the architecture and project conventions.
4. Propose a plan when the task involves multiple changes.
5. Explain important technical decisions.

During implementation:

- Modify only files relevant to the task.
- Preserve existing functionality.
- Avoid unnecessary refactoring.
- Do not overwrite user changes.
- Do not install dependencies without approval.
- Do not execute Git commits or pushes without approval.

After implementation:

1. Explain what changed.
2. Explain why the solution was chosen.
3. Identify the files modified.
4. Execute the relevant validations.
5. Report any errors or pending work.

Never claim that a test, build or validation
was successful without actually executing it.

## 9. Developer Learning

The developer is learning Next.js and React.

Therefore:

- Explain unfamiliar concepts.
- Describe why an implementation is necessary.
- Use practical examples when appropriate.
- Avoid unexplained code generation.
- Prioritize understanding over simply producing code.

The goal is not only to complete the portfolio,
but also to understand the technologies and
architectural decisions behind it.

## 10. Architecture Conventions

The project uses a combination of Feature-Based
Architecture and Hexagonal Architecture.

### General Structure

The source code is organized into:

- `app/`: Next.js routing, layouts and page composition.
- `features/`: Independent application features.
- `shared/`: Reusable components and utilities.

### Feature-Based Architecture

Each feature must encapsulate its own functionality.

The current feature list is defined in section 3.

Do not create unnecessary dependencies between features.

A feature must not import another feature, including
implementation details and type-only imports.

### Hexagonal Architecture

Use Hexagonal Architecture only when a feature
contains enough business logic, data management
or responsibilities to justify it.

Hexagonal layer rules apply only to features that
actually use Hexagonal Architecture. Do not create
these layers in simple features.

The layers are:

- `domain/`: Business entities and rules.
- `application/`: Use cases and ports.
- `infrastructure/`: Implementations of ports
  and data sources.
- `presentation/`: UI components.

Do not create empty layers or unnecessary abstractions.

Simple presentation-only features may use a
simpler structure.

### Dependency Rules

The following dependency rules are mandatory:

| Source | Destination | Allowed |
|---|---|---|
| app/ | features/ (public API only) | Yes |
| app/ | features/ (internal files) | No |
| app/ | composition root | No |
| app/ | shared/ | Yes |
| features/ | shared/ | Yes |
| features/ | app/ | No |
| features/ | other features/ | No |
| shared/ | app/ | No |
| shared/ | features/ | No |
| domain/ | application/ | No |
| domain/ | infrastructure/ | No |
| domain/ | presentation/ | No |
| domain/ | shared/ | Only framework-agnostic modules |
| application/ | domain/ | Yes |
| application/ | infrastructure/ | No |
| application/ | presentation/ | No |
| application/ | shared/ | Only framework-agnostic modules |
| presentation/ | application/ | Yes |
| presentation/ | domain/ | Yes |
| presentation/ | infrastructure/ | No |
| presentation/ | shared/ | Yes |
| infrastructure/ | application/ | Yes |
| infrastructure/ | domain/ | Yes |
| infrastructure/ | presentation/ | No |
| infrastructure/ | shared/ | Yes |
| composition root | domain/, application/, infrastructure/, shared/ | Yes |
| domain/, application/, infrastructure/, presentation/ | composition root | No |

Hexagonal layer rules apply only to features that use
Hexagonal Architecture.

Dependencies must form an acyclic graph. Circular imports
between files, modules, layers or features are forbidden.

Additional rules:

- Features must not import from other features,
  including implementation details and type-only imports.
- Shared resources must not depend on app or features.
- Domain must remain independent of frameworks, React,
  Next.js and infrastructure.
- Application must remain independent of React, Next.js,
  presentation and infrastructure.
- Infrastructure implements the ports defined by application.
- Inner layers must not know outer layers.

### Composition Root

The Composition Root is responsible for connecting
application ports and use cases with concrete
infrastructure implementations.

- Composition Root rules apply only to features that
  use Hexagonal Architecture.
- Add a Composition Root only when the feature has
  abstractions and implementations that need wiring.
- Resolve the wiring inside the feature through a dedicated
  composition module outside `domain/`, `application/` and
  `presentation/` (for example `composition/` at the feature root).
- Keep dependency wiring outside domain entities and
  application use cases.
- Do not instantiate infrastructure implementations inside
  domain entities, application use cases or presentation.
- Only the feature's public API may expose the ready-to-use
  composed objects or factories produced by the Composition Root.
- `app/` composes routes and pages only through feature public
  APIs; it must not import feature internals or the composition
  module directly.
- Do not create a composition module in simple features using
  local static data unless a real wiring need exists.
- Avoid introducing a global dependency injection framework
  unless justified.

### Cross-Feature Reuse

Features must not import from other features, including
type-only imports and public API imports.

When functionality or UI needs to be shared:

1. Evaluate whether it is genuinely reusable.
2. Move the reusable resource to shared/ when appropriate.
3. Avoid moving feature-specific business logic into shared/.

When a page needs multiple features, compose them in `app/`
through each feature's public API.

### Architectural Decisions

Before introducing a new layer, interface,
repository, service or abstraction:

1. Explain the problem it solves.
2. Evaluate whether the existing architecture
   already provides a suitable solution.
3. Prefer the simplest maintainable implementation.

Avoid overengineering.

### Public Feature API

Each feature must define a clear public API for its consumers.

- External consumers and `app/` must import a feature only
  through its public entry point (for example `@/features/<feature>`).
- Deep imports into a feature's internal folders are forbidden,
  including type-only imports.
- A feature must not import another feature, including its
  public API and type-only imports.
- Keep feature-specific implementation details private.
- Expose only the components, functions, hooks, types, use cases
  or composed entry points that consumers actually need.
- Do not expose infrastructure adapters, repositories or other
  implementation details from the public API.
- A feature must not expose internal files through its public API.
- `index.ts` is not mandatory for every feature. Use a feature
  entry point such as `index.ts` when the feature has external
  consumers or when it reinforces the architectural boundary.
- Do not create exports or entry points that have no real consumers.
- When a page needs multiple features, compose them in `app/`
  through each feature's public API.

<!-- context7 -->
Use Context7 MCP to fetch current documentation whenever the user asks about a library, framework, SDK, API, CLI tool, or cloud service — even well-known ones like React, Next.js, Prisma, Express, Tailwind, Django, or Spring Boot. This includes API syntax, configuration, version migration, porting code between libraries, platforms, or SQL dialects, library-specific debugging, setup instructions, and CLI tool usage. Use even when you think you know the answer — your training data may not reflect recent changes. Prefer this over web search for library docs.

Do not use for: refactoring, debugging, or reviewing code that does not depend on a library or platform API, or general programming concepts.

## Steps

1. Always start with `resolve-library-id` using the library name and what to look up in the library's documentation, unless the user provides an exact library ID in `/org/project` format
2. Pick the best match (ID format: `/org/project`) by: exact name match, description relevance, code snippet count, source reputation (High/Medium preferred), and benchmark score (higher is better). If results don't look right, try alternate names or queries (e.g., "next.js" not "nextjs", or rephrase the question). Use version-specific IDs when the user mentions a version
3. `query-docs` with the selected library ID and what to look up in the library's documentation (not single words), scoped to a single concept. If the question spans multiple distinct concepts (e.g. routing and auth and caching), make a separate `query-docs` call per concept with the same library ID, unless the question is about how the concepts interact — combined queries dilute ranking and return shallow results for each topic
4. Answer using the fetched docs
<!-- context7 -->
