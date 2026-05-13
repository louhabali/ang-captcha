#!/bin/bash

IMAGE_NAME="angul-it-nginx"
HOST_PORT=8080
CONTAINER_PORT=80

echo "Stopping and removing old containers for $IMAGE_NAME..."
docker rm -f $(docker ps -aq --filter ancestor=$IMAGE_NAME 2>/dev/null) 2>/dev/null

echo "Removing old image $IMAGE_NAME..."
docker rmi -f $IMAGE_NAME 2>/dev/null

echo "Building new Docker image..."
docker build -t $IMAGE_NAME .

echo "Running container..."
docker run -d -p $HOST_PORT:$CONTAINER_PORT $IMAGE_NAME

echo "Done! Your Angular app should be accessible at http://localhost:$HOST_PORT"
