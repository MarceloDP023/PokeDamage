FROM alpine:latest AS descarga

RUN apk add --no-cache curl unzip \
    && curl -fsSL https://github.com/oven-sh/bun/releases/latest/download/bun-linux-x64-musl.zip -o bun.zip \
    && unzip bun.zip

FROM alpine:latest

RUN apk add --no-cache libgcc libstdc++ \
    && adduser -D bun

COPY --from=descarga /bun-linux-x64-musl/bun /usr/local/bin/bun

USER bun
WORKDIR /app/test

CMD ["bun", "run", "test"]