# Контекст сборки: корень проекта (общий bun.lock)
FROM oven/bun:1.5.0 AS build
WORKDIR /app
COPY package.json bun.lock tsconfig.json ./
COPY apps/server/package.json apps/server/
COPY apps/web/package.json apps/web/
RUN --mount=type=cache,target=/root/.bun/install/cache bun install --frozen-lockfile
COPY apps/server apps/server
RUN cd apps/server && bun run build

FROM oven/bun:1.5.0
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/apps/server/dist ./
COPY apps/server/drizzle ./drizzle
USER bun
CMD ["bun", "index.js"]
