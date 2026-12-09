import type { Page ,Locator  } from '@playwright/test';
import { practicePages } from './practice_page';

export class Greet {
  greeting:Locator ;

  constructor(private page: Page) {
    this.greeting = this.page.getByTestId('greeting');
  }

  async open(name: string) {
    await this.page.goto(practicePages.parameterize(`&name=${name}`));
  }
} 