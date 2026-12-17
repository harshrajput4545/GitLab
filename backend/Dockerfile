
# Stage 1: Install application dependencies
FROM node:22-bookworm-slim AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

# Stage 2: Minimal production runtime (no npm CLI)
FROM gcr.io/distroless/nodejs22-debian13:nonroot

WORKDIR /app

COPY --from=build --chown=65532:65532 /app /app

ENV NODE_ENV=production

EXPOSE 5000

CMD ["server.js"]
