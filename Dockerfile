# Stage 1: Builder (prep kitchen - installs packages)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev

# Stage 2: Production (clean plate - keeps only what is needed to run)
FROM node:20-alpine
WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY server.js ./

# Run as non-root user for security
USER node

EXPOSE 3000
CMD ["node", "server.js"]
