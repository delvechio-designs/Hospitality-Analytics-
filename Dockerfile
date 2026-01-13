FROM public.ecr.aws/docker/library/node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build && ls

FROM public.ecr.aws/nginx/nginx:stable
COPY --from=build /app/out /opt/
COPY --from=build /app/default.conf.template /etc/nginx/templates/default.conf.template