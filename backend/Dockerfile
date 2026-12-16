
FROM node:22.24.0-alpine3.25

WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source
COPY . .

# Production environment
ENV NODE_ENV=production

# Backend port
EXPOSE 5000

# Run as non-root user
USER node

CMD ["node", "server.js"]
