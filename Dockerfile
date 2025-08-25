# Use Node.js LTS
FROM node:20

# Set working directory
WORKDIR /app

# Copy package filespplx-UA0TvNu4FLjof2bwwW5AolnsHd9FluFtjwm5MfFH20ZsXmTX
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy code
COPY . .

# Build frontend
RUN npm run build

# Use Nginx to serve build
FROM nginx:alpine
COPY --from=0 /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
