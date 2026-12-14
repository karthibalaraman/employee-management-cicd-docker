FROM node:alpine

WORKDIR /app/employee

COPY package*.json ./

RUN npm ci

COPY . .

RUN chown -R node:node /app/employee

USER node

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=30s --start-period=5s --retries=3 CMD ["node", "-e", "require('http').get('http://127.0.0.1:5000/health', r => process.exit(r.statusCode === 200 ? 0 : 1)).on('error', () => process.exit(1))"]
CMD [ "npm", "start" ]


