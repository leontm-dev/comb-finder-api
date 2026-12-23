###################
# BUILD FOR LOCAL DEVELOPMENT
###################


FROM node:22-alpine AS development

LABEL org.opencontainers.image.source="https://github.com/leontm-dev/comb-finder-api"
LABEL org.opencontainers.image.name="comp-finder-api"

WORKDIR /usr/src/app

RUN corepack enable

COPY --chown=node:node package*.json  pnpm-lock.yaml* pnpm-workspace.yaml* ./

RUN pnpm install --frozen-lockfile

COPY --chown=node:node . .

USER node

###################
# BUILD FOR PRODUCTION
###################

FROM node:22-alpine AS build

WORKDIR /usr/src/app

RUN corepack enable

COPY --chown=node:node package*.json pnpm-lock.yaml* pnpm-workspace.yaml* ./

COPY --chown=node:node --from=development /usr/src/app/node_modules ./node_modules

COPY --chown=node:node . .

RUN pnpm run build

ENV NODE_ENV=production

RUN pnpm install --prod --frozen-lockfile

USER node

###################
# PRODUCTION
###################

FROM node:22-alpine AS production

COPY --chown=node:node --from=build /usr/src/app/node_modules ./node_modules
COPY --chown=node:node --from=build /usr/src/app/dist ./dist

CMD [ "node", "dist/src/main.js" ]
