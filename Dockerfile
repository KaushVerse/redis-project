FROM node:22-alpine

# App directory
WORKDIR /app

# Install deps first (cache friendly)
COPY package*.json ./
RUN npm install

# Copy source
COPY . .

# App port
EXPOSE 3000

# Start app
CMD ["npm", "start"]
