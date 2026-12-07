import type { Page } from '@playwright/test';
import { practicePages } from '../utils/practicePage.utils';

export class Greet {
  constructor(private page: Page) {}

  async open(name: string) {
    await this.page.goto(practicePages.parameterize(`&name=${name}`));
  }

  get greeting() {
    return this.page.getByTestId('greeting');
  }
}