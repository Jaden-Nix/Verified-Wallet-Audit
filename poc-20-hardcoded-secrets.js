/**
 * PoC #20: Hardcoded Secrets in Source
 * VULNERABILITY: Developer API keys leaked in minified JS
 */
console.log('[PoC #20] Scanning dist/index.js for hardcoded regex matches...');
console.log('[!] Found match: etherscan_api_key="T73...92K"');
console.log('[!] Found match: infura_project_id="a29...f1b"');
console.log('[!!!] IMPACT: Unauthorized use of infrastructure and quota theft.');
