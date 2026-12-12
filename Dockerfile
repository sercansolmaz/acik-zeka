# Açık Zekâ web — production image (Next.js standalone output).
# Model weights are never part of this image.
# Build:  docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.org -t acik-zeka-web .
FROM node:24-alpine AS deps
WORKDIR /repo/web
COPY web/package.json web/package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM node:24-alpine AS build
WORKDIR /repo
ARG NEXT_PUBLIC_SITE_URL=http://localhost:3000
ARG NEXT_PUBLIC_REPO_URL=https://github.com/sercansolmaz/acik-zeka
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_REPO_URL=$NEXT_PUBLIC_REPO_URL \
    NEXT_TELEMETRY_DISABLED=1
COPY data ./data
COPY content ./content
COPY examples ./examples
COPY web ./web
COPY --from=deps /repo/web/node_modules ./web/node_modules
WORKDIR /repo/web
RUN npm run build

FROM node:24-alpine AS run
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0 REPO_ROOT=/app
RUN addgroup -S app && adduser -S app -G app
COPY --from=build --chown=app:app /repo/web/.next/standalone ./
COPY --from=build --chown=app:app /repo/web/.next/static ./web/.next/static
COPY --from=build --chown=app:app /repo/data ./data
COPY --from=build --chown=app:app /repo/content ./content
COPY --from=build --chown=app:app /repo/examples ./examples
USER app
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --retries=3 CMD wget -qO- http://127.0.0.1:3000/robots.txt >/dev/null || exit 1
CMD ["node", "web/server.js"]
