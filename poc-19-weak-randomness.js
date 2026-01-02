/**
 * PoC #19: Weak Randomness in Non-Critical UI
 * VULNERABILITY: Use of Math.random for session tracking
 */
console.log('[PoC #19] Analyzing session ID generation...');
const sessionID = Math.random().toString(36);
console.log(`[!] Session ID: ${sessionID} (Generated via Math.random)`);
console.log('[!!!] IMPACT: Predictable session IDs can lead to session fixations.');
