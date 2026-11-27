FROM node:20-alpine

WORKDIR /app

# Copy manifests first so dependency layers are cached between builds.
# --ignore-scripts skips the Husky "prepare" script (a dev-only tool, absent here).
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts

COPY src ./src
COPY data ./data

# Run as the built-in unprivileged node user, not root.
USER node

EXPOSE 3000
CMD ["node", "src/server.js"]
