# Monitoring — BuMath

## Sentry setup

1. Create a project at [sentry.io](https://sentry.io) (type: JavaScript/React).
2. Copy the DSN from **Settings → Client Keys (DSN)**.
3. Add to your production environment:
   ```
   VITE_SENTRY_DSN=https://xxxxxxxx@oNNNNNN.ingest.sentry.io/NNNNNNNN
   ```
4. Sentry only initialises when **both** `VITE_SENTRY_DSN` is non-empty **and**
   `import.meta.env.PROD` is `true`. Local development is always silent.

## Non-PII event policy

BuMath collects no student PII in error events. The following fields are
stripped from every event before it is sent to Sentry:

| Field | Reason |
|---|---|
| `phone` | Student / parent contact number |
| `sdt` | Vietnamese alias for phone number |
| `full_name` | Student's real name |
| `submission` | Student assignment content |
| `answer` | Student quiz answer |
| `file_url` | Storage path to submitted file |

The scrubber is implemented in `src/lib/monitoring/sentry.ts →
sanitizeSentryEvent` and is applied via the `beforeSend` hook.

## Source maps

Source maps are uploaded to Sentry only when all three CI variables are set:

```
SENTRY_AUTH_TOKEN=   # from Sentry → Settings → Auth Tokens
SENTRY_ORG=          # your Sentry organisation slug
SENTRY_PROJECT=      # your Sentry project slug
```

`vite.config.ts` enables `sentryVitePlugin` and `build.sourcemap` conditionally
on these variables. If any is missing, the build produces no source maps and no
upload occurs.

## Staging smoke test

After configuring `VITE_SENTRY_DSN` in the staging/production environment:

1. Deploy the build.
2. Open browser DevTools console on the live site.
3. Execute:
   ```js
   import("@sentry/react").then(Sentry => Sentry.captureMessage("smoke-test"));
   ```
   Or temporarily throw a known error in a component and reload.
4. Verify the event appears in Sentry within ~30 seconds.
5. Confirm the event contains **no** fields listed in the Non-PII table above.
