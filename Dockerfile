# Use Node.js official image
FROM node:18

# Create app directory
WORKDIR /app

# Copy package.json first for dependency installation
COPY package.json .

# Install dependencies
RUN npm install

# Copy app source
COPY . .

# Expose port
EXPOSE 3000

# Command to run the app
CMD ["npm", "start"]
