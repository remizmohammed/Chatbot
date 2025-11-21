# Use official Node.js runtime for React build
FROM node:16 AS build

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the application code
COPY . .

# Build the React app
RUN npm run build

# Use Nginx to serve the React build
FROM nginx:alpine

# Copy built files from the first stage
COPY --from=build /usr/src/app/build /usr/share/nginx/html

# Expose the Nginx default port 80
EXPOSE 80

# No need for CMD since Nginx is the default entry point