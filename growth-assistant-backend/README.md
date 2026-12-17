# GHINOVA private growth assistant

This is a personal, read-only prototype companion to the public Growth Studio. Deploy this directory as a distinct Vercel project named `ghinova-growth-assistant`. **Before deployment, enable Vercel Authentication for all environments** (including production); do not expose the API to the public. Set a restricted project-specific AI Gateway budget. This code uses Vercel OIDC and the verified Gemini 2.5 Flash Lite model. It does not require a separate AI API key on Vercel. No payment auto-top-up is configured.

## Instagram setup

1. The Instagram account must be professional (Creator or Business).
2. In [Meta for Developers](https://developers.facebook.com/apps/), create or open an appropriate app with the Instagram API with Instagram Login product/use case. Connect your own account, accept any tester invitation, authorize it, and generate an Instagram User access token. For a personal test use the account where you have the appropriate app role. Request only `instagram_business_basic` and `instagram_business_manage_insights` as available for your app. The endpoint uses Instagram Login (`graph.instagram.com`), not Facebook Login.
3. In Vercel project → Settings → Environment Variables, create secret `INSTAGRAM_ACCESS_TOKEN`, targeted to Production. Paste the access token directly into the secret settings, never GitHub/chat. Redeploy.
4. Open the private project, select Sync Instagram. The app validates the actual token, displays the username, and reports optional metric failures individually. Permissions, account type, API version and data availability determine supported insights. If a token expires or is revoked, generate/refresh it in Meta and replace the secret, then redeploy.

The server does not store account data, raw API responses, or token in the client. Credentials are never part of an LLM request. Clicking Generate with AI can optionally send counts and recent public post captions with metrics to AI Gateway. No DMs, publication, follows, ads, or automatic engagement.

The supported Graph API version is v25.0, configurable only by updating and testing the source. Insights cover the last seven complete UTC days; dates and missing data are visible. Likes/comments are post totals, not reach. Meta may suppress or return no data for certain metrics.

## Tests

`npm test` uses mocked upstream services; no real credentials are used or costs incurred. Vercel deployment health checks must additionally verify AI Gateway access and Meta authorization with real credentials. GitHub holds source only; deploy the directory to the protected project. Public static site users should continue using the free local Growth Studio.

