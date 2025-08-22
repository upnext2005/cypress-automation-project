# Dockerfile for Cypress testing
FROM cypress/browsers:node18.12.0-chrome107

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy test files and configuration
COPY cypress cypress
COPY cypress.config.js .

# Copy any additional files needed
COPY . .

# Verify Cypress installation
RUN npx cypress verify

# Create directories for artifacts
RUN mkdir -p cypress/screenshots cypress/videos cypress/reports

# Set permissions
RUN chmod -R 755 cypress

# Default command
CMD ["npm", "run", "cy:run"]

# Health check
HEALTHCHEK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD npx cypress version || exit 1