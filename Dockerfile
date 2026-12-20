FROM node:lts-slim

RUN mkdir -p /app && chown node:node /app

USER node

WORKDIR /app

COPY --chown=node:node package.json package-lock.json ./

RUN npm ci

ENV PATH="/app/node_modules/.bin:${PATH}"

WORKDIR /app/test

CMD ["npm", "run", "test"]