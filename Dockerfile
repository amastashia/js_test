FROM node:lts-alpine
COPY . .
RUN apk update \
  && apk upgrade \
  && npm install
EXPOSE 3000
CMD ["npm", "start"]
