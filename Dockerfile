# Stage 1: Build the Angular application
FROM node:22-alpine as build-step
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:alpine
# Copy the build output from the build-step to Nginx's public directory
# Note: The output path may vary depending on angular.json (usually dist/project-name/browser)
COPY --from=build-step /app/dist/confluence/browser /usr/share/nginx/html
# Copy the custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
