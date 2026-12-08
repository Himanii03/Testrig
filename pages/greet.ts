import type { Page } from '@playwright/test';
import { practicePages } from './practicePage';

export class Greet {
  greeting;

  constructor(private page: Page) {
    this.greeting = this.page.getByTestId('greeting');
  }

  async open(name: string) {
    await this.page.goto(practicePages.parameterize(`&name=${name}`));
  }
} 