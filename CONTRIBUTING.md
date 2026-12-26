# Contributing to Venus

Thanks for helping out. Bug reports and pull requests are welcome. Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Setup

Node 20 or newer is needed for development (see `.nvmrc`).

```bash
npm ci
npm run typecheck    # tsc --noEmit on src
npm run test:types   # tests + type narrowing
npm run build        # dist/ (cjs + esm + .d.ts)
```

## Guidelines

- Venus has zero runtime dependencies. Keep it that way.
- Relative imports in `src/` use the `.js` extension (`NodeNext`).
- Error strings are prefixed with `Venus:`.
- `request()` never throws: new failures are a `VenusErrorCode` returned in the response.
- A test file exercises only one config mode (`venus.config` or `createClient`), because the mode is locked per module instance.
- Public behavior changes update both `CHANGELOG.md` and `README.MD`.

## Workflow (GitHub Flow)

`main` is the only long-lived branch and is always releasable. Never commit to it directly: it is protected and only changes through pull requests.

1. Update `main` and branch off it with a short-lived branch named after the change type:

```bash
git switch main
git pull origin main
git switch -c fix/short-description   # feat/..., fix/..., chore/..., docs/..., refactor/..., test/...
```

2. Commit, push the branch and open a pull request against `main`.
3. The PR title must follow [Conventional Commits](https://www.conventionalcommits.org) (`feat: add retry hook`, `fix: abort on timeout`). PRs are squash-merged, so the title becomes the commit on `main`.
4. CI (Node 20/22/24 and the Node 18 smoke test) must pass. The branch is deleted automatically when the PR is merged.
5. Afterwards, clean up locally:

```bash
git switch main
git pull origin main
git branch -d fix/short-description
```

Keep branches small and short-lived. Rebase on `main` if it moved while you worked.

## Releasing (maintainers)

1. Branch `chore/release-X.Y.Z` from `main`, bump the version with `npm version X.Y.Z --no-git-tag-version` and add a `## [X.Y.Z]` section to `CHANGELOG.md`.
2. Open a PR titled `chore: release X.Y.Z` and merge it into `main` once CI passes.
3. Tag the merge commit on `main` and push the tag:

```bash
git switch main
git pull origin main
git tag vX.Y.Z
git push origin vX.Y.Z
```

The `Release` workflow checks that the tag is on `main`, publishes to npm through Trusted Publishing and creates the GitHub release from the changelog.
