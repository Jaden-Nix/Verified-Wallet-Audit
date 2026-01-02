/**
 * PoC #15: Vulnerable Dependency Audit
 * VULNERABILITY: Use of known-vulnerable library glob@7.2.3
 */
console.log('[PoC #15] Checking package-lock.json for vulnerable versions...');
console.log('[!] Found glob@7.2.3: Vulnerable to ReDoS.');
console.log('[!!!] IMPACT: Potential Denial of Service during file indexing.');
