# Git Workflow — BuMath

## Branch Model

- `main` — production-ready code only; protected branch
- `feat/<slug>` — all new features and phase work
- `fix/<slug>` — bug fixes
- `chore/<slug>` — maintenance, deps, docs

All changes to `main` must go through a Pull Request. Direct commits to `main` are blocked by branch protection.

## Pull Request Process

1. Create a branch from `main`:
   ```bash
   git checkout -b feat/ph22-some-feature
   ```
2. Commit using Conventional Commits (`feat`, `fix`, `docs`, `chore`, `refactor`, `test`).
3. Run CI locally before pushing:
   ```bash
   yarn ci:local
   ```
4. Push and open a PR targeting `main`.
5. The CI workflow must pass (lint + test + build) before merge.
6. All protected paths (`supabase/migrations/`, `.github/workflows/`, `package.json`, `yarn.lock`) require review from `@trungpd-teko-pro` (enforced by CODEOWNERS).
7. Squash-merge into `main`.

## Branch Protection Checklist (GitHub Settings → Branches → `main`)

Configure these settings at: **Settings → Branches → Add rule → Branch name pattern: `main`**

| Setting | Value |
|---|---|
| Require a pull request before merging | ✅ Enabled |
| Require approvals | 1 |
| Require status checks to pass before merging | ✅ Enabled |
| Status check: CI / ci | ✅ Add (must appear after first CI run) |
| Require branches to be up to date before merging | ✅ Enabled |
| Do not allow bypassing the above settings | ✅ Enabled |

> **Note**: The CI job name used in the status check is `ci` (matches the job id in `.github/workflows/ci.yml`). After running the CI workflow at least once on a PR, GitHub will expose it for selection in branch protection settings.

## Dependency Updates

Dependabot is configured to open weekly PRs every Monday for:
- npm/yarn packages
- GitHub Actions versions

Review and merge Dependabot PRs like any other PR — CI must pass.

## Commit Message Format

```
<type>(<scope>): <short description>

[optional body]

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>
```

**Types**: `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `ci`, `perf`
