# Git Branching Strategy

This document outlines the branching strategy for the AthletePath project to maintain clean git history, avoid merge conflicts, and ensure smooth development workflow.

## 🎯 Branch Structure

### **Main Branches**

- **`main`** → Production-ready code (always deployable)
- **`develop`** → Integration branch for testing features before production

### **Supporting Branches**

- **`feature/feature-name`** → Individual features or enhancements
- **`bugfix/bug-description`** → Non-urgent bug fixes
- **`hotfix/critical-fix`** → Urgent production fixes

## 🔄 Daily Workflow

### **For New Features**

```bash
# 1. Always start from latest main
git checkout main
git pull origin main

# 2. Create feature branch with descriptive name
git checkout -b feature/social-media-cards

# 3. Work on your feature (make multiple commits as needed)
git add .
git commit -m "Add social media card generator component"
git add .
git commit -m "Add card styling and responsive design"

# 4. When feature is complete, merge to develop for testing
git checkout develop
git pull origin develop
git merge feature/social-media-cards

# 5. Test thoroughly on develop environment
# Run tests, check functionality, verify no regressions

# 6. If tests pass, release to production
git checkout main
git pull origin main
git merge develop
git push origin main

# 7. Keep develop in sync with main
git checkout develop
git merge main
git push origin develop

# 8. Clean up feature branch
git branch -d feature/social-media-cards
```

### **For Non-Urgent Bug Fixes**

```bash
# 1. Branch from main
git checkout main
git pull origin main
git checkout -b bugfix/user-profile-validation

# 2. Fix the bug
git add .
git commit -m "Fix user profile validation edge case"

# 3. Follow same merge process as features
git checkout develop
git merge bugfix/user-profile-validation
# Test, then merge to main
git checkout main
git merge develop
git push origin main

# 4. Cleanup
git branch -d bugfix/user-profile-validation
```

### **For Urgent Production Hotfixes**

```bash
# 1. Branch directly from main
git checkout main
git pull origin main
git checkout -b hotfix/payment-processing-error

# 2. Make the urgent fix
git add .
git commit -m "Fix payment processing timeout issue"

# 3. Deploy directly to production (skip develop for urgency)
git checkout main
git merge hotfix/payment-processing-error
git push origin main

# 4. Sync the fix back to develop
git checkout develop
git merge main
git push origin develop

# 5. Clean up
git branch -d hotfix/payment-processing-error
```

## 📋 Branch Naming Conventions

| Branch Type | Naming Pattern | Example |
|-------------|----------------|---------|
| Feature | `feature/descriptive-name` | `feature/cookie-consent-modal` |
| Bug Fix | `bugfix/bug-description` | `bugfix/dashboard-loading-spinner` |
| Hotfix | `hotfix/critical-issue` | `hotfix/stripe-webhook-timeout` |

## ⚡ Decision Tree

### When to use each branch type:

**Hotfix (`hotfix/`):**
- ✅ Production is broken or severely impacted
- ✅ Security vulnerability discovered
- ✅ Payment system down
- ✅ Data loss risk
- ✅ Site completely inaccessible

**Bug Fix (`bugfix/`):**
- ✅ Minor UI glitches
- ✅ Non-critical validation issues
- ✅ Performance improvements
- ✅ Edge case handling
- ✅ Can wait for next release cycle

**Feature (`feature/`):**
- ✅ New functionality
- ✅ UI/UX enhancements
- ✅ New integrations
- ✅ Feature improvements

## 🔒 Key Principles

### **1. Always Start from Main**
- Never branch from `develop` or other feature branches
- Ensures clean foundation and avoids contamination
- Makes cherry-picking and rollbacks easier

### **2. Keep Branches Short-Lived**
- Feature branches should live < 1 week
- Merge frequently to avoid large conflicts
- Break large features into smaller, mergeable pieces

### **3. Test in Develop First**
- Use `develop` as staging/integration environment
- Test all features before merging to `main`
- Exception: Critical hotfixes can skip develop

### **4. Maintain Clean History**
- Use descriptive commit messages
- Squash related commits when appropriate
- Delete branches after merging

### **5. Stay Synchronized**
- Pull latest `main` before creating branches
- Keep `develop` synchronized with `main`
- Regularly update long-running branches

## 📅 Weekly Maintenance

```bash
# Keep develop in sync with main (run weekly)
git checkout develop
git pull origin main
git push origin develop
```

## 🚫 Anti-Patterns to Avoid

- ❌ Working directly on `develop` for extended periods
- ❌ Creating branches from `develop` or feature branches
- ❌ Long-lived feature branches (> 1 week)
- ❌ Pushing directly to `main` without testing
- ❌ Forgetting to sync branches regularly
- ❌ Using generic branch names like `fix` or `update`

## 🔧 Example Scenarios

### Scenario 1: Adding Cookie Consent Feature
```bash
git checkout main
git pull origin main
git checkout -b feature/cookie-consent-modal
# ... develop feature ...
git checkout develop
git merge feature/cookie-consent-modal
# ... test feature ...
git checkout main
git merge develop
git push origin main
```

### Scenario 2: Critical Payment Bug
```bash
git checkout main
git pull origin main
git checkout -b hotfix/stripe-webhook-failure
# ... fix critical issue ...
git checkout main
git merge hotfix/stripe-webhook-failure
git push origin main
git checkout develop
git merge main
```

### Scenario 3: UI Polish Bug
```bash
git checkout main
git pull origin main
git checkout -b bugfix/dashboard-mobile-layout
# ... fix layout issue ...
git checkout develop
git merge bugfix/dashboard-mobile-layout
# ... test on staging ...
git checkout main
git merge develop
git push origin main
```

## 📈 Benefits of This Strategy

1. **Clean History** - Easy to track what went into each release
2. **Parallel Development** - Multiple developers can work without conflicts
3. **Easy Rollbacks** - Can quickly revert problematic changes
4. **Clear Separation** - Features, fixes, and hotfixes are clearly distinguished
5. **Reduced Conflicts** - Short-lived branches minimize merge conflicts
6. **Quality Assurance** - Develop branch serves as integration testing

## 🆘 Emergency Procedures

### If you accidentally work on wrong branch:
```bash
# Save your work
git stash

# Switch to correct branch
git checkout main
git pull origin main
git checkout -b feature/correct-branch-name

# Apply your work
git stash pop
```

### If you need to sync an old feature branch:
```bash
git checkout feature/old-branch
git merge main  # Bring in latest changes
# Resolve any conflicts
git add .
git commit -m "Resolve merge conflicts with main"
```

---

## 📚 Additional Resources

- See `/Docs/WORKFLOW.md` for general development workflow
- See `/Docs/COMMANDS.md` for useful git commands
- See `/Docs/DEVELOPMENT_GUIDE.md` for coding standards

**Remember: When in doubt, start from `main` and keep it simple!**