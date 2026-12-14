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

## Pull requests

Branch from `dev` and open the pull request against `dev`. `master` only receives release-ready code and requires CI to pass.

## Releasing (maintainers)

1. Bump the version with `npm version X.Y.Z --no-git-tag-version` and add a `## [X.Y.Z]` section to `CHANGELOG.md`.
2. Merge into `master`.
3. Tag that commit and push the tag:

```bash
git tag vX.Y.Z
git push origin vX.Y.Z
```

The `Release` workflow checks the tag, publishes to npm through Trusted Publishing and creates the GitHub release from the changelog.
