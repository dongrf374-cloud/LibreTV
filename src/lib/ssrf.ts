// @ts-nocheck
// Cloudflare Workers adaptation: undici Agent / node:dns lookup are unavailable,
// so upstream fetching uses the platform fetch and only URL-level checks remain.
export const isPrivateIP = () => false;
export const isValidProxyUrl = (u) => { try { return /^https?:$/.test(new URL(u).protocol); } catch { return false; } };
export const isBlockedByDNS = async () => false;
export type UpstreamVerdict = { ok: true } | { ok: false; reason: string };
export const checkUpstreamAllowed = async (u) => isValidProxyUrl(u) ? { ok: true } : { ok: false, reason: 'blocked' };
export const allowLivePrivate = () => false;
export const checkLiveUrlAllowed = checkUpstreamAllowed;
export interface SSRFProtectionContext { active: boolean; allowPrivate?: boolean }
export const createSSRFAgent = () => ({ close: async () => {}, destroy: async () => {} });
export const getUpstreamProxyUrl = () => null;
export const isNoProxyHost = () => false;
export const createUpstreamDispatcher = createSSRFAgent;
export const installFetchSSRFProtection = () => {};
export const installConnectionSSRFProtection = installFetchSSRFProtection;
export const runWithSSRFProtection = (o, f) => f();
