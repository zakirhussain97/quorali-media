const configuredOrigin =
  process.env.NEXT_PUBLIC_CLIPPING_APP_URL?.trim() ||
  (process.env.NODE_ENV === "development" ? "http://127.0.0.1:8765" : "");

const clippingAppOrigin = (() => {
  if (!configuredOrigin) {
    return null;
  }

  const url = new URL(configuredOrigin);
  const isLocalHttp =
    process.env.NODE_ENV !== "production" &&
    url.protocol === "http:" &&
    ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);

  if (url.protocol !== "https:" && !isLocalHttp) {
    throw new Error(
      "NEXT_PUBLIC_CLIPPING_APP_URL must use HTTPS, except for localhost during development.",
    );
  }

  if (url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error(
      "NEXT_PUBLIC_CLIPPING_APP_URL must be an origin, for example https://app.quoralimedia.com.",
    );
  }

  return url.origin;
})();

export const clippingAppSignupUrl = clippingAppOrigin
  ? new URL("/signup", clippingAppOrigin).toString()
  : null;

export const clippingAppLoginUrl = clippingAppOrigin
  ? new URL("/login", clippingAppOrigin).toString()
  : null;
