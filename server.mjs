import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';
import { createHeadersObject } from 'next-secure-headers';
// evaluated before Next loads .env files — must not pull in env-dynamics.mjs
import { getContentSecurityPolicy } from './config/csp/policy.mjs';

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = Number(process.env.PORT) || 3000;
// when using middleware `hostname` and `port` must be provided below
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();
// cannot import from next.config.mjs because this will break env load
const CACHE_CONTROL_HEADER = 'x-cache-control';
// ISR keeps an entry per unique path forever, sized by the path
const MAX_PATHNAME_LENGTH = 256;

const getPathnameLength = (url) => {
  const queryStart = url.indexOf('?');
  return queryStart === -1 ? url.length : queryStart;
};

// allows us to override cache-control header
const overrideSetHeader = (res) => {
  const setHeader = res.setHeader;
  let cacheControlOverwritten = false;
  res.setHeader = function (header, value) {
    if (header.toLowerCase() === CACHE_CONTROL_HEADER) {
      cacheControlOverwritten = true;
      return setHeader.call(this, 'Cache-Control', value);
    }

    if (header.toLowerCase() === 'cache-control' && cacheControlOverwritten) {
      return this;
    }

    return setHeader.call(this, header, value);
  };
};

// Next can swallow startup rejections; log the error and exit nonzero.
app
  .prepare()
  .then(() => {
    // The only place that puts CSP on every response, including SSG/ISR cache
    // hits (per-render hooks never fire for those). Computed after prepare()
    // so Next has loaded .env files; dev intentionally runs without CSP.
    // Non-CSP rules are explicitly disabled: createHeadersObject emits defaults
    // for omitted rules (X-Frame-Options: deny would break iframe embedding —
    // Safe Apps), and next.config.mjs headers() owns the non-CSP headers.
    const secureHeaders = dev
      ? {}
      : createHeadersObject({
          contentSecurityPolicy: getContentSecurityPolicy(),
          frameGuard: false,
          forceHTTPSRedirect: false,
          noopen: false,
          nosniff: false,
          expectCT: false,
          referrerPolicy: false,
          xssProtection: false,
        });

    const server = createServer(async (req, res) => {
      if (getPathnameLength(req.url) > MAX_PATHNAME_LENGTH) {
        res.statusCode = 414;
        res.end();
        return;
      }

      // Be sure to pass `true` as the second argument to `url.parse`.
      // This tells it to parse the query portion of the URL.
      const parsedUrl = parse(req.url, true);

      overrideSetHeader(res);
      for (const [headerName, headerValue] of Object.entries(secureHeaders)) {
        res.setHeader(headerName, headerValue);
      }

      await handle(req, res, parsedUrl);
    })
      .once('error', (err) => {
        console.error(err);
        process.exit(1);
      })
      .listen(port, () => {
        console.debug(`> Ready on http://${hostname}:${port}`);
      });
    // prevents malicious client from slowly sending headers and rest of request
    server.headersTimeout = 10_000;
    server.requestTimeout = 30_000;
    server.maxHeadersCount = 50;
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
