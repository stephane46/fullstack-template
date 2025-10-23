# Git Workflow

## Initial Setup

```bash
git init
git config user.email "your@email.com"
git config user.name "Your Name"
git remote add origin https://github.com/yourusername/your-repo.git
```

## Creating a Feature

```bash
# Create feature branch
git checkout -b feature/your-feature

# Make changes
# ... code ...

# Commit
git add .
git commit -m "feat: describe your changes"

# Push
git push origin feature/your-feature
```

## Pushing to GitHub

```bash
git add .
git commit -m "Initial commit"
git push -u origin main
```

## Tags and Releases

```bash
# Create a tag
git tag -a v1.0.0 -m "Release v1.0.0"

# Push tag
git push origin v1.0.0
```
