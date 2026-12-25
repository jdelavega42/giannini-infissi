# Node con Chromium, per eseguire Lighthouse senza installare nulla sulla macchina.
FROM node:24-slim
RUN apt-get update \
 && apt-get install -y --no-install-recommends chromium fonts-liberation \
 && rm -rf /var/lib/apt/lists/*
ENV CHROME_PATH=/usr/bin/chromium
