FROM node:lts

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

ENV PATH="/app/node_modules/.bin:${PATH}"

WORKDIR /app/test

CMD ["npm", "run", "test"]