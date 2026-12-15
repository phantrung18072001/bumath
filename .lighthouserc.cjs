// Lighthouse CI budget config for prerendered public pages.
// Run after `yarn build && yarn seo:prerender`.
module.exports = {
  ci: {
    collect: {
      staticDistDir: "./dist",
      url: [
        "/",
        "/gioi-thieu/",
        "/thanh-toan/",
        "/huong-dan/",
        "/tai-lieu/",
        "/danh-muc/",
      ],
      numberOfRuns: 1,
      settings: {
        preset: "desktop",
        // Skip audits that are known environment constraints, not code quality issues:
        // - third-party-cookies: Google Fonts CDN sets cookies (outside our control)
        // - valid-source-maps: source maps are only built when SENTRY_AUTH_TOKEN is set
        skipAudits: ["third-party-cookies", "valid-source-maps"],
      },
    },
    assert: {
      assertions: {
        "categories:seo": ["error", { minScore: 0.95 }],
        "categories:performance": ["error", { minScore: 0.75 }],
        "categories:accessibility": ["error", { minScore: 0.9 }],
        "categories:best-practices": ["error", { minScore: 0.9 }],
        "categories:pwa": "off",
      },
    },
    upload: {
      target: "temporary-public-storage",
    },
  },
};
