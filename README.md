# saas-platform
NestJS + Apollo GraphQL SaaS backend with JWT auth, Prisma ORM, RabbitMQ messaging, WebSocket notifications, and Docker support.

## Tech Stack
Node.js · NestJS · TypeScript · Apollo GraphQL · Prisma · JWT / Passport · AMQP / RabbitMQ · WebSockets · Docker

## Features
- GraphQL API with schema-first design
- JWT + Passport authentication
- Prisma ORM with migration support
- RabbitMQ message queue for async microservice communication
- Real-time WebSocket notifications
- Response caching

## Getting Started
```bash
cp .env.sample .env
npm install
npx prisma migrate dev
npm run start:dev
# GraphQL Playground → http://localhost:3000/graphql
```