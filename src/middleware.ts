import { defineMiddleware } from "astro:middleware";
const PATH_LOGIN = "/dashboard/auth";
export const onRequest = defineMiddleware((ctx, next) => {
  const { pathname } = ctx.url;
  console.log(pathname);
  if (!pathname.startsWith("/dashboard") || pathname === PATH_LOGIN)
    return next();
  if (pathname === "/dashboard") {
    return ctx.redirect(PATH_LOGIN);
  }
});
