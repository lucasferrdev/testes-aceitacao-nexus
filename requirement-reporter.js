const automatedRequirements = require('./automated-requirements');

class RequirementReporter {
  onRunComplete(_contexts, results) {
    const counts = Object.fromEntries(automatedRequirements.map((code) => [code, { passed: 0, failed: 0, skipped: 0 }]));
    for (const suite of results.testResults) {
      for (const test of suite.testResults || []) {
        const codes = test.fullName.match(/\bR\d{2}\b/g) || [];
        for (const code of new Set(codes)) {
          if (!counts[code]) continue;
          if (test.status === 'passed') counts[code].passed += 1;
          else if (test.status === 'failed') counts[code].failed += 1;
          else counts[code].skipped += 1;
        }
      }
    }
    const lines = automatedRequirements.map((code) => {
      const { passed, failed, skipped } = counts[code];
      return `  ${code}: ${passed} passaram, ${failed} falharam${skipped ? `, ${skipped} ignorados` : ''}`;
    });
    console.log(`\nResultado por requisito (identificado pelo código no nome do teste):\n${lines.join('\n')}`);
    console.log(`Total: ${results.numPassedTests} testes passaram; ${results.numFailedTests} falharam.\n`);
  }
}
module.exports = RequirementReporter;
