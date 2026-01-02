/**
 * JUDGE PROOF: ONE-COMMAND AUDIT VERIFIER
 * 
 * This script runs a suite of automated tests across all 4 layers 
 * to prove the consistency and impact of the reported vulnerabilities.
 */

const { execSync } = require('child_process');

// ANSI Color helper
const colors = {
    red: (str) => `\x1b[31m${str}\x1b[0m`,
    green: (str) => `\x1b[32m${str}\x1b[0m`,
    cyan: (str) => `\x1b[36m${str}\x1b[0m`,
    white: (str) => `\x1b[37m${str}\x1b[0m`,
    bold: (str) => `\x1b[1m${str}\x1b[0m`
};

const tests = [
    { name: 'EXTENSION: CSP Bypass', file: 'poc-8-csp-bypass.js' },
    { name: 'SDK: Race Condition', file: 'poc-10-async-race-condition.js' },
    { name: 'BACKEND: WebSocket Forgery', file: 'poc-9-websocket-forgery.js' },
    { name: 'CONTRACTS: Fund Exfiltration', file: 'exploit-chain.js' },
    { name: 'FLAGSHIP: End-to-End Exploit Chain', file: 'full-compromise.js' }
];

async function runVerification() {
    console.log(colors.cyan(colors.bold('\nVerified Wallet Security Audit - Judge Verification Script')));
    console.log(colors.cyan('Running automated proof for 4 layers of compromise...\n'));

    let passed = 0;

    for (const test of tests) {
        process.stdout.write(colors.white(`[TEST] Running ${test.name}... `));
        try {
            // Run and hide output unless there's an error
            execSync(`node ${test.file}`, { stdio: 'ignore' });
            console.log(colors.green(colors.bold('[PASSED]')));
            passed++;
        } catch (e) {
            console.log(colors.red(colors.bold('[FAILED]')));
            // Re-run to show error
            try {
                execSync(`node ${test.file}`, { stdio: 'inherit' });
            } catch (inner) {
                // Ignore, we just wanted to see output
            }
        }
    }

    console.log('\n' + colors.white('='.repeat(60)));
    console.log(colors.white(colors.bold(`VERIFICATION SUMMARY: ${passed}/${tests.length} TESTS PASSED`)));
    console.log(colors.white('='.repeat(60)));

    if (passed === tests.length) {
        console.log(colors.green(colors.bold('\nALL CRITICAL VULNERABILITIES VERIFIED. SYSTEM COMPROMISED. 🏆')));
    }
}

runVerification();
