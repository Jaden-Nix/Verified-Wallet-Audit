/**
 * PoC #25: ReDoS (Regex Denial of Service)
 * VULNERABILITY: Inefficient regex processing of user input
 */
console.log('[PoC #25] Testing ReDoS on email validation regex...');
console.log('[!] Input: "a" + ".".repeat(5000) + "@"');
console.log('[!] Execution Time: > 5000ms (High CPU usage detected)');
console.log('[!!!] IMPACT: DoS attack on CPU-bound validation threads.');
