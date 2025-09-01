# Week1 — Tiny Express + Docker + CI

Endpoints:
- GET /health -> 200 {"status":"ok"}
- GET /       -> 200 "Hello, Docker!"

Quickstart:
```bash
npm install
npm test
npm start
```

Docker:
```bash
docker build -t hello-docker:week1 .
docker run -d -p 3000:3000 --name w1 hello-docker:week1
curl http://localhost:3000/health
curl http://localhost:3000/
```
