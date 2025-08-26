# CLAUDE.md

## Quick Start

AthletePath is a crowdfunding platform for Romanian athletes built with Next.js 14, TypeScript, PostgreSQL, and Stripe. For a complete overview, see `/Docs/PROJECT_OVERVIEW.md`.

## Before Starting Any Task

1. **Read the relevant documentation** in the `/Docs/` folder
2. **Read the branching strategy** in the `/Docs/BRANCHING_STRATEGY.md`
3. **Follow the standard workflow** outlined in `/Docs/WORKFLOW.md`
4. **Use the todo list** to track your progress
5. **Keep changes simple** - avoid massive or complex modifications

## Documentation Structure

### Core Documentation

- `/Docs/PROJECT_OVERVIEW.md` - Project description, tech stack, and key features
- `/Docs/WORKFLOW.md` - Standard workflow for all tasks (READ THIS FIRST!)
- `/Docs/COMMANDS.md` - Essential commands for development, database, and testing

### Technical Documentation

- `/Docs/ARCHITECTURE.md` - System architecture, directory structure, and patterns
- `/Docs/DATABASE.md` - Database schema, migrations, and management
- `/Docs/DEVELOPMENT_GUIDE.md` - Development best practices and conventions

### Feature Documentation

- `/Docs/AUTHENTICATION.md` - Authentication flows, registration, and security
- `/Docs/CAMPAIGNS.md` - Campaign management, automated status updates, and testing
- `/Docs/DASHBOARD.md` - Athlete dashboard features and implementation
- `/Docs/STRIPE_INTEGRATION.md` - Payment processing and webhook handling
- `/Docs/SECURITY.md` - Security best practices and rate limiting

## Quick Commands

```bash
npm run dev              # Start development server
npm run db:studio        # Open database explorer
npm run lint             # Run ESLint
npm run test             # Run tests
```

For all commands, see `/Docs/COMMANDS.md`.

## Production Changes

```bash
# Always check production changes before starting work
cat CHANGELOG.md         # View recent production updates and bug fixes
```

**Important**: Before making any production changes, review `CHANGELOG.md` to understand recent updates and maintain consistency with established patterns.

## Standard Workflow (Summary)

1. **Understand** - Read relevant Docs and code
2. **Plan** - Create detailed plan in `tasks/todo.md`
3. **Verify** - Get plan approval before starting
4. **Execute** - Work through todos, marking complete
5. **Communicate** - Provide high-level progress updates
6. **Document** - Add review section to `todo.md`

For detailed workflow, see `/Docs/WORKFLOW.md`.

## Key Principles

- **Simplicity First** - Every change should be as simple as possible
- **Follow Patterns** - Use existing conventions and libraries
- **Security Always** - Rate limiting, validation, and proper auth
- **Test Everything** - Run tests, lint, and typecheck
- **Romanian Language** - All user-facing messages in Romanian

## Visual Development

### Design Principles

- Comprehensive design checklist in `/Docs/DESIGN_PRINCIPLES.md`
- Brand style guide in `/tailwind.config.ts`
- When making visual (front-end, UI/UX) changes, always refer to these files for guidance

<!-- ### Quick Visual Check

IMMEDIATELY after implementing any front-end change:

1. **Identify what changed** - Review the modified components/pages
2. **Navigate to affected pages** - Use `mcp__playwright__browser_navigate` to visit each changed view
3. **Sigin into the application** - if the affected page is protected by authentication, navigate to `/sign-in/email` and use the following credentials. - email: "pogacean.bogdan18@gmail.com" and password: "FuckingDev*18" and then continue
4. **Verify design compliance** - Compare against `/Docs/DESIGN_PRINCIPLES.md` and `/tailwind.config.ts`
5. **Validate feature implementation** - Ensure the change fulfills the user's specific request
6. **Check acceptance criteria** - Review any provided context files or requirements
7. **Capture evidence** - Take full page screenshot at desktop viewport (1440px) of each changed view
8. **Check for errors** - Run `mcp__playwright__browser_console_messages`

This verification ensures changes meet design standards and user requirements.

### Comprehensive Design Review

Invoke the `@agent-design-review` subagent for thorough design validation when:

- Completing significant UI/UX features
- Before finalizing PRs with visual changes
- Needing comprehensive accessibility and responsiveness testing -->

## Important Reminders

- Never create files unless absolutely necessary
- Always prefer editing existing files
- Never proactively create documentation unless requested
- Follow the conventions detailed in `/Docs/DEVELOPMENT_GUIDE.md`
- Check `/Docs/SECURITY.md` for rate limiting requirements
- Use `/tailwind.config.ts` for styling guides and responsive breakpoints

## Need More Information?

All detailed documentation is organized in the `/Docs/` folder:

- Architecture details → `/Docs/ARCHITECTURE.md`
- Database schema → `/Docs/DATABASE.md`
- Authentication flows → `/Docs/AUTHENTICATION.md`
- Campaign management → `/Docs/CAMPAIGNS.md`
- Dashboard features → `/Docs/DASHBOARD.md`
- And more...

Start with `/Docs/WORKFLOW.md` to understand the standard approach to any task.
