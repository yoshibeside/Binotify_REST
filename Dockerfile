FROM node:16.17.0

COPY . /app
WORKDIR /app

RUN npm install

EXPOSE 3030

CMD ["npm", "run", "start"]