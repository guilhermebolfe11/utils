const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

export const SITE_URL = configuredSiteUrl || "https://utils.guilhermebolfe.com.br";
export const SITE_NAME = "Utils";
export const SITE_DESCRIPTION = "Free online developer tools — format JSON, generate UUIDs, encode Base64, hash strings, compare diffs, and more. Fast, private, runs entirely in your browser.";
