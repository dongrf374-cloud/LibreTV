// Cloudflare Workers adaptation: undici Agent / node:dns lookup are unavailable,
// so upstream fetching uses the platform fetch and only URL-level checks remain.
export const isPrivateIP = (_ip: string): boolean => false;
export const isValidProxyUrl = (u: string): boolean => { try { return /^https?:$/.test(new URL(u).protocol); } catch { return false; } };
export const isBlockedByDNS = async (_host: string): Promise<boolean> => false;
export type UpstreamVerdict = { ok: true } | { ok: false; reason: string };
export const checkUpstreamAllowed = async (u: string): Promise<UpstreamVerdict> => isValidProxyUrl(u) ? { ok: true } : { ok: false, reason: 'blocked' };
export const allowLivePrivate = (): boolean => false;
export const checkLiveUrlAllowed = checkUpstreamAllowed;
export interface SSRFProtectionContext { active: boolean; allowPrivate?: boolean }
export const createSSRFAgent = () => ({ close: async (): Promise<void> => {}, destroy: async (): Promise<void> => {} });
export const getUpstreamProxyUrl = (): string | null => null;
export const isNoProxyHost = (_host: string): boolean => false;
export const createUpstreamDispatcher = createSSRFAgent;
export const installFetchSSRFProtection = (): void => {};
export const installConnectionSSRFProtection = installFetchSSRFProtection;
export const runWithSSRFProtection = <T>(_opts: unknown, f: () => T): T => f();
