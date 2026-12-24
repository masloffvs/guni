# Build context: project root (shared bun.lock)
FROM oven/bun:1.5.0 AS build
WORKDIR /app
COPY package.json bun.lock tsconfig.json ./
COPY apps/server/package.json apps/server/
COPY apps/web/package.json apps/web/
COPY apps/worker/package.json apps/worker/
COPY apps/timer/package.json apps/timer/
COPY packages/bridge/package.json packages/bridge/
RUN --mount=type=cache,target=/root/.bun/install/cache bun install --frozen-lockfile
COPY packages packages
COPY apps/server apps/server
RUN cd apps/server && bun run build

FROM oven/bun:1.5.0
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/apps/server/dist ./
COPY apps/server/drizzle ./drizzle
USER bun
CMD ["bun", "index.js"]
