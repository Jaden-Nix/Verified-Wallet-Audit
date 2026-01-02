/**
 * PoC #17: Log Injection
 * VULNERABILITY: Improper sanitization of user input in logs
 */
console.log('[PoC #17] Attempting to inject malicious entries into system logs...');
const userInput = "NormalTx\n[SYSTEM_CRITICAL] Auth Bypass Successful for Admin";
console.log(`[LOGGING] Processing: ${userInput}`);
console.log('[!!!] IMPACT: Log forgery can hide malicious activity from auditors.');
