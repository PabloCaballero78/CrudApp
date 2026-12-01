FROM node:16-alpine
WORKDIR /app
COPY package.json package-lock.json ./
# Se instalan también las devDependencies porque server.js usa cors y multer
RUN npm ci || npm install
COPY . .
ENV PORT=4000
EXPOSE 4000
CMD ["node", "server.js"]
