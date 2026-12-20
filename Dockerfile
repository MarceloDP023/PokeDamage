FROM node:lts-slim

RUN mkdir -p /app && chown node:node /app

USER node

WORKDIR /app

COPY --chown=node:node package.json package-lock.json ./

RUN npm ci && npm cache clean --force && rm package.json package-lock.json

ENV PATH="/app/node_modules/.bin:${PATH}"

WORKDIR /app/test

CMD ["npm", "run", "test"]