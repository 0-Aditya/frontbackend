Multi-Container Application Using Docker Compose

(Frontend + Backend + MongoDB)

Project Overview

This project containerizes a simple web application consisting of:

Frontend: React.js

Backend: Node.js with Express

Database: MongoDB

All services are orchestrated using Docker Compose and can be started or stopped using a single command.

Project Structure:

frontbackend/
├── backend/
│   ├── Dockerfile
│   └── (Node.js + Express source code)
├── frontend/
│   ├── Dockerfile
│   └── (React source code)
├── docker-compose.yml
└── README.md

Technologies Used

Docker

Docker Compose

React.js

Node.js (Express)

MongoDB

Service Details

Frontend runs on port 3001 (host)

Backend runs on port 3000

MongoDB runs on port 27017

MongoDB data is persisted using a Docker volume

Container Communication

Frontend communicates with backend using container DNS:

http://backend:3000


Backend connects to MongoDB using container DNS:

mongodb://mongo:27017/mydb

Deployment Guide (Commands Only)
Build and start all services
docker-compose up -d --build

View running containers
docker ps

View logs
docker logs backend
docker logs frontend

Stop all services
docker-compose down

Verification

Frontend UI: http://localhost:3001

Backend API: http://localhost:3000/items

MongoDB data persists even after container restart
