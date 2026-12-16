---
title: Hardened Node Dockerfile
description: Multi-stage Node image with pinned base digest, non-root user, health check, and a release target that reuses the published build.
topic: devops
tags: [container, docker]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** node:26-alpine

## Use when

- A Node service or MCP server ships as a container and the image should be small, reproducible and run as non-root.
- The image must contain exactly the code that was published to npm (release target).

## Don't use when

- The image is a development environment with many tools; see the PHP variants.
- The app is not Node.

## Availability and cost

A Dockerfile needs no GitHub feature. Building and publishing to GitHub Container Registry works for public and private repositories on the Free plan (storage limits of the registry apply; not checked against current terms).

## GitHub setup

No setup required for the Dockerfile itself. Publishing needs `packages: write` in the workflow.

## Snippet

`Dockerfile` (condensed from `gander-mcp/osm-tagging-schema-mcp/Dockerfile`):

```dockerfile
FROM --platform=$BUILDPLATFORM node:26-alpine@sha256:<digest> AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --ignore-scripts
COPY tsconfig.json ./
COPY src/ ./src/
RUN npm run build
RUN test -f dist/index.js || (echo "Build failed" && exit 1)

FROM node:26-alpine@sha256:<digest> AS runtime-base
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force
RUN addgroup -g 1001 -S mcp && \
    adduser -S -D -H -u 1001 -h /app -s /sbin/nologin -G mcp -g mcp mcp && \
    chown -R mcp:mcp /app
USER mcp
ENV NODE_ENV=production
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000/health', r => process.exit(r.statusCode === 200 ? 0 : 1)).on('error', () => process.exit(1))"

FROM runtime-base AS development
COPY --from=builder /app/dist ./dist
ENTRYPOINT ["node", "dist/index.js"]

FROM runtime-base AS release
COPY dist/ ./dist/
RUN test -f dist/index.js || (echo "dist/ not provided" && exit 1)
ENTRYPOINT ["node", "dist/index.js"]
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| Base image | `node:26-alpine@sha256:...` | Pinned by digest, so a moved tag cannot change the build. |
| `--ignore-scripts` | on every `npm ci` | No install scripts run during the build. |
| `--omit=dev` | in the runtime stage | Production dependencies only. |
| `USER` | non-root user (uid 1001) | The process does not run as root. |
| `--target release` | with a pre-built `dist/` | The image holds the same code as the npm package. |

## Requirements

- Prerequisites: `package-lock.json`, `.dockerignore`, and for `--target release` a `dist/` directory in the build context.
- Publishing workflow: see [Docker build and push](/snippets/container/docker-build-push-action).

## Variants

4 Dockerfiles exist, only the first is this pattern:

- **Node multi-stage**: `gander-mcp/osm-tagging-schema-mcp/Dockerfile`.
- **OSS-Fuzz build image**: `gander-mcp/osm-tagging-schema-mcp/.ossfuzz/Dockerfile`, based on the OSS-Fuzz builder pinned by digest, prepared for a possible future submission.
- **Legacy PHP devcontainer**: `gander-pages/feng-shui-wlade/.devcontainer/Dockerfile`: PHP 7.4 and Node 12 stages, a Composer binary copied from a pinned image, and the Symfony CLI downloaded as a pinned release with a verified SHA-256 instead of `curl | bash`. It points apt at `archive.debian.org` because Debian 11 is end of life.
- **PHP dev image**: `gander-tools/docker-dev/Dockerfile` with build arguments for PHP and Xdebug versions and a `dev` user.

## Pitfalls

- A digest pin goes stale; update it with Renovate or the `curl ... | jq` command in the Dockerfile comment.
- The release target fails unless `dist/` is copied into the build context first.
- `--ignore-scripts` also skips a `prepare` script such as `lefthook install`, which is intended here.
- The health check differs for stdio transport (no HTTP); the source falls back to a plain Node check.

### Problems already fixed (from repository history)

- **Multi-platform build: `npm: not found` (exit 127) on ARM64.** The builder stage must run on the build host: `FROM --platform=$BUILDPLATFORM` (`gander-mcp/osm-tagging-schema-mcp`, `7ad619a`).
- **"exec format error" from a pinned digest.** A digest copied from one architecture pointed at `linux/arm/v6` and broke multi-platform builds, so pinning was removed (`ff2e465`). The current Dockerfile pins the manifest-list digest instead, which includes every platform; copy the digest from the manifest list, not from a single image.
- **Install scripts ran in the image.** `npm ci` ran `prepare` (Lefthook) inside the build; fixed with `--ignore-scripts` (`2cb75ca`, `8b6f603`).
- **`dist/` missing in the release image.** `.dockerignore` excluded `dist/`, so the release target had nothing to copy (`7f3da52`, `f2d4588`). Keep `dist/` out of the ignore list when using `--target release`.
- **Legacy dev image installers broke.** Symfony CLI install and apt package lookups failed repeatedly in 2023 (`gander-tools/docker-dev`, `d5a6288`, `359950a`, `2a9207b`); the newer devcontainer uses a pinned release with a verified SHA-256.
