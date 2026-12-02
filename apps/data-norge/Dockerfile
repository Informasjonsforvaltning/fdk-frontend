# glibc base: the standalone output carries the native binaries (e.g. sharp) installed on the
# glibc CI runner, so a musl image such as Alpine cannot load them.
FROM node:22-slim
WORKDIR /app
# dist/apps/data-norge is the Next.js standalone output packaged by `nx build data-norge`:
# a traced node_modules, apps/data-norge/server.js, and the app's .next/static and public files.
COPY dist/apps/data-norge ./
ENV NODE_ENV=production
ENV PORT=8080
ENV HOSTNAME=0.0.0.0
CMD [ "node", "apps/data-norge/server.js" ]
