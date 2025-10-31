FROM nginx:1.25-alpine

# Remove the default Nginx configuration file
RUN rm /etc/nginx/conf.d/default.conf

# Copy the application files to the Nginx HTML directory
# This includes index.html, index.tsx, and all component/service directories
COPY . /usr/share/nginx/html

# Note: Since this project uses ES modules and has no build step,
# we copy the source files (.tsx) directly. The browser will handle them.

# Expose port 80 for Nginx
EXPOSE 80

# The command to start Nginx when the container launches
CMD ["nginx", "-g", "daemon off;"]