FROM nginx:1.31.10
COPY index.html style.css script.js /usr/share/nginx/html/
EXPOSE 81