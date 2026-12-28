FROM node:26-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG SITE_URL
ENV SITE_URL=${SITE_URL}
RUN npm run build && npm prune --omit=dev

FROM node:26-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8080
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/_site ./_site
COPY scripts/serve.mjs scripts/neon-auth.mjs scripts/mcp.mjs scripts/wiki-tools.mjs ./scripts/
COPY scripts/articles.mjs scripts/wiki-routes.mjs scripts/wiki-store.mjs ./scripts/
COPY src/_includes ./src/_includes
COPY vendor/fuse.cjs ./vendor/
USER node
EXPOSE 8080
CMD ["node","scripts/serve.mjs"]
