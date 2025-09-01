FROM node:20-alpine
WORKDIR /app

# Copy only package files first to leverage layer caching
COPY package*.json ./
RUN npm ci --omit=dev

# Copy app source
COPY src ./src

ENV NODE_ENV=production
EXPOSE 3000
CMD [ "node", "src/server.js" ]
