# Stage 1: Build the React application
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

# Stage 2: Serve the production build using Nginx
FROM nginx:1.27-alpine

#This copies our custom Nginx configuration into the Nginx container.
COPY nginx.conf /etc/nginx/conf.d/default.conf

#Copying the build output from the previous stage to the Nginx html directory.
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]