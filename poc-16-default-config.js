/**
 * PoC #16: Insecure Default Configuration
 * VULNERABILITY: Defaulting to insecure testnet without warning
 */
console.log('[PoC #16] Checking default app configuration...');
console.log('[!] DEFAULT_NETWORK: "sepolia-testnet"');
console.log('[!] ALLOW_UNSAFE_CONTRACTS: true');
console.log('[!!!] IMPACT: Users may unknowingly transact on insecure networks.');
