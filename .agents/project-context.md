# Project Context

> **Instructions for the AI agent:** Read this file first when starting any task in this project.
> Do NOT overwrite this file without user permission.
> Generated automatically by `ai-dev-starter init`.

---

## Project Identity

```yaml
project_name: "pezeshkyab"
version: "0.1.0"
description: "Application codebase"
repository: "local"
```

---

## Tech Stack

```yaml
# Backend
backend_language: "typescript"
backend_framework: "nextjs-api"
backend_version: ""

# Frontend
frontend_framework: "next"
frontend_language: "typescript"
styling: "tailwind"

# Database
databases:
  - type: "mongodb"
    orm: "mongoose"

# Infrastructure
hosting: "unknown"
containerized: false
ci_cd: "none"
```

---

## Architecture

```yaml
pattern: "Next.js App Router"
layers:
  - name: "Next.js App Router Pages & APIs"
    path: "src/app"
  - name: "UI Components"
    path: "src/components"
  - name: "Frontend / API Services"
    path: "src/services"
  - name: "Custom React Hooks"
    path: "src/hooks"
  - name: "Data Models"
    path: "src/models"

key_directories:
  - path: "src/app"
    purpose: "Next.js App Router Pages & APIs"
  - path: "src/components"
    purpose: "UI Components"
  - path: "src/services"
    purpose: "Frontend / API Services"
  - path: "src/hooks"
    purpose: "Custom React Hooks"
  - path: "src/models"
    purpose: "Data Models"
```

---

## Development Commands

```yaml
install: "npm install"
dev_server: "npm run dev"
build: "npm run build"
test: "echo "No test runner configured""
lint: "npm run lint"
migrate: ""
```

---

## Testing Setup

```yaml
backend_test_framework: "unknown"
test_directory: "tests"
integration_tests: false
e2e_tests: false
coverage_target: 80
```

---

## Review and Report Settings

```yaml
report_language: "fa"       # fa = Persian (Farsi), en = English
severity_threshold: "P2"    # Minimum severity to include in reports (P0, P1, P2, P3)
auto_review_on_change: false # If true, AI automatically runs PR-Agent review after every code edit prompt
```

---

## Important Constraints

```yaml
# Safety constraints enforced across all AI workflows
never_do:
  - "Never commit or push directly to git"
  - "Never run destructive migrations in production"
  - "Never expose environment credentials or secrets"
  - "Never make edits outside the user-requested scope"
```

---

## Project Notes

<!-- Add any additional context the AI should know about this project. -->
