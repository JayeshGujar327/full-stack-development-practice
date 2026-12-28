FROM node:22-alpine AS builder
WORKDIR /work
COPY build.js .
RUN node build.js
FROM nginx:alpine
COPY --from=builder /work/dist/ /usr/share/nginx/html/
