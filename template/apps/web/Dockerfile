# Контекст сборки: корень проекта (общий bun.lock)
FROM oven/bun:1.5.0 AS build
WORKDIR /app
COPY package.json bun.lock tsconfig.json ./
COPY apps/server/package.json apps/server/
COPY apps/web/package.json apps/web/
RUN --mount=type=cache,target=/root/.bun/install/cache bun install --frozen-lockfile
COPY apps/web apps/web
RUN cd apps/web && bun run build

FROM oven/bun:1.5.0
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/apps/web/dist ./
USER bun
CMD ["bun", "server.js"]
