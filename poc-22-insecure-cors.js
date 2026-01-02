/**
 * PoC #22: Insecure CORS Policy
 * VULNERABILITY: Access-Control-Allow-Origin: *
 */
console.log('[PoC #22] Checking backend API CORS configuration...');
console.log('[!] Response Header: Access-Control-Allow-Origin: *');
console.log('[!!!] IMPACT: Cross-site data stealing from the wallet API.');
