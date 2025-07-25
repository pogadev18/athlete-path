# CLAUDE.md

## Quick Start

AthletePath is a crowdfunding platform for Romanian athletes built with Next.js 14, TypeScript, PostgreSQL, and Stripe. For a complete overview, see `/docs/PROJECT_OVERVIEW.md`.

## 🚀 Before Starting Any Task

1. **Read the relevant documentation** in the `/docs/` folder
2. **Follow the standard workflow** outlined in `/docs/WORKFLOW.md`
3. **Use the todo list** to track your progress
4. **Keep changes simple** - avoid massive or complex modifications

## 📚 Documentation Structure

### Core Documentation
- `/docs/PROJECT_OVERVIEW.md` - Project description, tech stack, and key features
- `/docs/WORKFLOW.md` - Standard workflow for all tasks (READ THIS FIRST!)
- `/docs/COMMANDS.md` - Essential commands for development, database, and testing

### Technical Documentation
- `/docs/ARCHITECTURE.md` - System architecture, directory structure, and patterns
- `/docs/DATABASE.md` - Database schema, migrations, and management
- `/docs/DEVELOPMENT_GUIDE.md` - Development best practices and conventions

### Feature Documentation
- `/docs/AUTHENTICATION.md` - Authentication flows, registration, and security
- `/docs/CAMPAIGNS.md` - Campaign management, automated status updates, and testing
- `/docs/DASHBOARD.md` - Athlete dashboard features and implementation
- `/docs/STRIPE_INTEGRATION.md` - Payment processing and webhook handling
- `/docs/SECURITY.md` - Security best practices and rate limiting

## 🔧 Quick Commands

```bash
npm run dev              # Start development server
npm run db:studio        # Open database explorer
npm run lint             # Run ESLint
npm run test             # Run tests
```

For all commands, see `/docs/COMMANDS.md`.

## 📋 Standard Workflow (Summary)

1. **Understand** - Read relevant docs and code
2. **Plan** - Create detailed plan in `tasks/todo.md`
3. **Verify** - Get plan approval before starting
4. **Execute** - Work through todos, marking complete
5. **Communicate** - Provide high-level progress updates
6. **Document** - Add review section to `todo.md`

For detailed workflow, see `/docs/WORKFLOW.md`.

## 🎯 Key Principles

- **Simplicity First** - Every change should be as simple as possible
- **Follow Patterns** - Use existing conventions and libraries
- **Security Always** - Rate limiting, validation, and proper auth
- **Test Everything** - Run tests, lint, and typecheck
- **Romanian Language** - All user-facing messages in Romanian

## 📝 Important Reminders

- Never create files unless absolutely necessary
- Always prefer editing existing files
- Never proactively create documentation unless requested
- Follow the conventions detailed in `/docs/DEVELOPMENT_GUIDE.md`
- Check `/docs/SECURITY.md` for rate limiting requirements

## 🔍 Need More Information?

All detailed documentation is organized in the `/docs/` folder:
- Architecture details → `/docs/ARCHITECTURE.md`
- Database schema → `/docs/DATABASE.md`
- Authentication flows → `/docs/AUTHENTICATION.md`
- Campaign management → `/docs/CAMPAIGNS.md`
- Dashboard features → `/docs/DASHBOARD.md`
- And more...

Start with `/docs/WORKFLOW.md` to understand the standard approach to any task.