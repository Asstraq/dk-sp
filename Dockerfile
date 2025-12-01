# Use Ubuntu as base image to install MongoDB
FROM ubuntu:22.04

# Avoid interactive prompts during package installation
ENV DEBIAN_FRONTEND=noninteractive

# Install Node.js 18.x
RUN apt-get update && \
    apt-get install -y curl gnupg && \
    curl -fsSL https://deb.nodesource.com/setup_18.x | bash - && \
    apt-get install -y nodejs

# Install MongoDB
RUN apt-get update && \
    apt-get install -y wget ca-certificates netcat-openbsd && \
    wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | apt-key add - && \
    echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-7.0.list && \
    apt-get update && \
    apt-get install -y mongodb-org mongodb-mongosh && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Create MongoDB data directory
RUN mkdir -p /data/db && \
    chown -R mongodb:mongodb /data/db

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application files
COPY . .

# Create MongoDB log directory
RUN mkdir -p /var/log/mongodb && \
    chown -R mongodb:mongodb /var/log/mongodb

# Create startup script
RUN echo '#!/bin/bash\n\
set -e\n\
\n\
# Start MongoDB in the background\n\
echo "Starting MongoDB..."\n\
mongod --bind_ip_all --fork --logpath /var/log/mongodb/mongod.log\n\
\n\
# Wait for MongoDB to be ready\n\
echo "Waiting for MongoDB to be ready..."\n\
counter=0\n\
max_attempts=30\n\
while [ $counter -lt $max_attempts ]; do\n\
  if mongosh --eval "db.adminCommand(\"ping\")" --quiet > /dev/null 2>&1 || nc -z localhost 27017; then\n\
    echo "MongoDB is ready!"\n\
    break\n\
  fi\n\
  echo "MongoDB is not ready yet. Waiting... ($counter/$max_attempts)"\n\
  sleep 2\n\
  counter=$((counter + 1))\n\
done\n\
\n\
if [ $counter -eq $max_attempts ]; then\n\
  echo "MongoDB failed to start after $max_attempts attempts"\n\
  exit 1\n\
fi\n\
\n\
# Start the Node.js application\n\
echo "Starting Node.js application..."\n\
exec node main.js\n\
' > /app/start.sh && \
    chmod +x /app/start.sh

# Expose ports
EXPOSE 8080 27017

# Start MongoDB and application
CMD ["/app/start.sh"]

