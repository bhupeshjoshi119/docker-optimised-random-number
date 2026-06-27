FROM node:20.18.0-alpine3.19

# 1. Copy package files first
COPY package-lock.json /home/app/package-lock.json

COPY package.json /home/app/package.json

COPY src/server.js /home/app/src/server.js

COPY Dockerfile Dockerfile

WORKDIR /home/app

RUN npm install

EXPOSE 8000-8009

CMD ["npm", "start"]


