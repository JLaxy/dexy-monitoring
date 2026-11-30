# Stage 1: Build React
FROM node:24-alpine AS builder

WORKDIR /app

COPY frontend/package*.json ./

RUN npm ci

COPY frontend/ ./

# Verify environment file exists
RUN ls -la
RUN test -f .env.prod

RUN npm run build -- --mode prod

# Stage 2: Serve React using Nginx
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

COPY nginx/default.conf.template \
    /etc/nginx/templates/default.conf.template

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
