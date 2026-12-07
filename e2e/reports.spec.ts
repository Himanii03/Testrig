import { test, expect } from '../fixtures/parallel_fixture';

test.describe.configure({ mode: 'parallel' });

for (const name of ['daily', 'weekly', 'monthly', 'yearly']) {
  test(`${name} report`, async ({ reports }) => {
    await reports.open();
    await reports.generateReport(name);
    await reports.verifyReport(name);
  });
}