FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
COPY apps/client/package*.json ./apps/client/

RUN npm ci --ignore-scripts

COPY apps/client ./apps/client

ARG VITE_API_URL=/api
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build --workspace=apps/client --ignore-scripts

FROM nginx:alpine AS runner

COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=builder /app/apps/client/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
