import type { Page,Locator  } from '@playwright/test';
import { practicePages } from './practice_page';
export class PracticePage {
  couponInput:Locator ;
  couponApply:Locator ;
  exportButton:Locator ;
  copyButton:Locator ;
  orderTotal:Locator ;
  exportStatus:Locator ;
  copyStatus:Locator ; 

  async open() {
    await this.page.goto(practicePages.annotationPage());
  }

  constructor(private page: Page) {
    this.couponInput = this.page.getByTestId('coupon-input');
    this.couponApply = this.page.getByTestId('coupon-apply');
    this.exportButton = this.page.getByTestId('export-button');
    this.copyButton = this.page.getByTestId('copy-link');
    this.orderTotal = this.page.getByTestId('order-total');
    this.exportStatus = this.page.getByTestId('export-status');
    this.copyStatus = this.page.getByTestId('copy-status');
  }
 
  async applyCoupon() {
    await this.couponInput.fill('SAVE10');
    await this.couponApply.click();
  }

  async exportCSV() {
    await this.exportButton.click();
  }

  async copyLink() {
    await this.copyButton.click();
  }
}
