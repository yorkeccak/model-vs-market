export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const SITE_NAME = "Model vs Market";
export const SITE_TITLE = "Model vs Market - Can AI out-guess the market?";
export const SITE_DESCRIPTION =
  "Decision models from OpenAI and TypeSafe read today's news, never the odds, and put a probability on any question. Watch them change their minds article by article, then compare them with live Polymarket and Kalshi prices.";
export const REPO_URL = "https://github.com/yorkeccak/model-vs-market";
// Shared posts link to your deployment when it has a public URL, otherwise to the repo.
export const SHARE_URL = process.env.NEXT_PUBLIC_SITE_URL || REPO_URL;
export const VALYU_URL = "https://platform.valyu.ai/?utm_source=model-vs-market&utm_medium=referral";
