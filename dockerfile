# --- Stage 1: Build the application ---
FROM node:18-alpine AS builder
WORKDIR /app

# Copy package manifests
COPY package*.json ./
# If you are using yarn, uncomment the line below and comment out npm install
# COPY yarn.lock ./

# Install dependencies
RUN npm install
# RUN yarn install

# Copy the rest of the source code
COPY . .

# Build the project (if applicable)
RUN npm run build
# RUN yarn build

# --- Stage 2: Serve the application ---
FROM node:18-alpine AS runner
WORKDIR /app

# Install a simple production server (like serve) to host the build
RUN npm install -g serve

# Copy build files from the builder stage
# Note: Adjust 'dist' to 'build' or '.next' depending on your framework's output folder
COPY --from=builder /app/dist ./dist

# Expose the port specified in your documentation
EXPOSE 8080

# Run the server on port 8080
CMD ["serve", "-s", "dist", "-l", "8080"]
