FROM node:22-alpine

WORKDIR /app

# Copy package files first
COPY src/package*.json ./
RUN npm ci --omit=dev

# Copy source code
COPY src/ ./

USER node

EXPOSE 3000

CMD ["node", "app.js"]
