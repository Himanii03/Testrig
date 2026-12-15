
// Assignment 6

import { test as base } from './baseFixture';
import { Logger } from '../utils/logger';

export const authTest = base.extend<
  { account: { email: string } },
  { workerAccount: { email: string } }
>({
  workerAccount: [
    async (_, use, workerInfo) => {
      await use({
        email: `worker-${workerInfo.workerIndex}@lab.test`
      });
    },
    { scope: 'worker' }
  ],

  account: async ({ workerAccount }, use) => {

    Logger.log(`FIXTURE ACTION: Using account ${workerAccount.email}`);

    try {
      await use(workerAccount);


    } catch (error) {
      throw error;

      throw error;
    }
  },
});
