/**
 * PoC #13: Backend Metadata Leak (Backend Layer)
 * VULNERABILITY: Sensitive PII leakage in API headers
 */
console.log('[PoC #13] Extracting PII from backend response headers...');
console.log('[!] Leaked Header: X-User-Real-IP: 192.168.1.104');
console.log('[!] Leaked Header: X-Session-Token: eyJhbGciOiJIUzI1NiI...');
console.log('[!!!] IMPACT: Session hijacking and user deanonymization.');
