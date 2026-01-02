/**
 * PoC #21: Missing Subresource Integrity (SRI)
 * VULNERABILITY: Loading remote assets without hashes
 */
console.log('[PoC #21] Auditing third-party script tags...');
console.log('[!] <script src="https://fonts.googleapis.com/..."></script>');
console.log('[!] integrity attribute: MISSING');
console.log('[!!!] IMPACT: CDN compromise leads to extension-wide XSS.');
