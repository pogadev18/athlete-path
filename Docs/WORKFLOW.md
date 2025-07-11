# Standard Workflow

This document outlines the standard workflow for working on tasks in the AthletePath project.

## Task Workflow

1. **Think Through the Problem**
   - Understand the requirements completely
   - Read relevant codebase files
   - Identify dependencies and impacts

2. **Create a Plan**
   - Write a detailed plan to `tasks/todo.md`
   - Break down complex tasks into smaller steps
   - List all todo items that can be checked off

3. **Verify the Plan**
   - Present the plan for approval before starting
   - Ensure alignment with project goals
   - Confirm technical approach

4. **Execute the Plan**
   - Work on todo items sequentially
   - Mark items as complete as you progress
   - Keep changes simple and focused

5. **Communicate Progress**
   - Provide high-level explanations of changes
   - Update on completion of major milestones
   - Report any blockers or issues

6. **Document the Work**
   - Add a review section to `todo.md`
   - Summarize all changes made
   - Include any relevant information for future reference

## Key Principles

### Simplicity First
- Make every task and code change as simple as possible
- Avoid massive or complex changes
- Every change should impact as little code as possible
- Everything is about simplicity

### Communication
- Provide clear, high-level explanations
- Keep updates concise and relevant
- Focus on what changed and why

### Quality Checks
- Run tests after making changes
- Verify lint and typecheck pass
- Ensure all rate limiting is in place
- Validate Romanian translations

## Before Starting Any Task

1. **Understand the Context**
   - Read relevant documentation in `/docs/`
   - Check existing patterns in the codebase
   - Review related components and functions

2. **Plan Your Approach**
   - Consider impacts on other features
   - Identify required database changes
   - Plan for testing and validation

3. **Follow Conventions**
   - Use existing patterns and libraries
   - Maintain consistent code style
   - Follow security best practices

## Common Task Types

### Feature Development
1. Review requirements in detail
2. Check database schema needs
3. Plan data access and use cases
4. Design UI components
5. Implement with tests
6. Verify security and rate limiting

### Bug Fixes
1. Reproduce the issue
2. Identify root cause
3. Plan minimal fix
4. Test thoroughly
5. Verify no regressions

### Refactoring
1. Understand current implementation
2. Plan incremental changes
3. Maintain functionality
4. Improve code quality
5. Update tests as needed