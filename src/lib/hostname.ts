import { defaultDomain, getSiteConfigByDomain } from "./site-config";

type HeaderStore = {
  get(name: string): string | null;
};

export function normalizeHostname(host: string | null | undefined) {
  if (!host) {
    return defaultDomain;
  }

  const name = host.toLowerCase().replace(/:\d+$/, "");

  // Preview deployments of a "capital-*" branch show Hacoco Capital.
  return /^hacoco-art-domains-git-capital-.+\.vercel\.app$/.test(name)
    ? "hacococapital.com"
    : name;
}

export function getSiteConfigFromHeaders(headerStore: HeaderStore) {
  const forwardedHost = headerStore.get("x-site-hostname");
  const host = normalizeHostname(forwardedHost ?? headerStore.get("host"));

  return getSiteConfigByDomain(host);
}
