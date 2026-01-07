import { defineMiddleware } from "astro:middleware";
const PATH_LOGIN = "/dashboard/auth";
export const onRequest = defineMiddleware((ctx, next) => {
  const { pathname } = ctx.url;
  if (!pathname.startsWith("/dashboard") || pathname === PATH_LOGIN)
    return next();
  // TODO: protect route
  if (pathname.startsWith("/dashboard")) return next();
  if (pathname.startsWith("/dashboard")) {
    return ctx.redirect(PATH_LOGIN);
  }
});
