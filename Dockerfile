# ==========================================
# SREE CORPORATION
# DOCKERFILE
# ==========================================

FROM nginx:alpine

LABEL maintainer="Sree Corporation"

WORKDIR /usr/share/nginx/html

COPY . .

EXPOSE 80

CMD ["nginx","-g","daemon off;"]