import fs from 'fs';
import path from 'path';

import { parse } from 'csv-parse/sync';
import { test, expect } from '../fixtures/coupon_fixture';

type CouponRecord = {
  code: string;
  expected: string;
};

const records = parse(
  fs.readFileSync(
    path.join(__dirname, '..', 'test_data', 'coupons.csv'),
    'utf-8'
  ),
  {
    columns: true,
    skip_empty_lines: true
  }
) as CouponRecord[];

for (const rec of records) {
  test(`coupon ${rec.code}`, async ({ coupon }) => {

    await coupon.open();

    await coupon.applyCoupon(rec.code);

    await expect(coupon.couponResult)
      .toHaveText(rec.expected);

  });
}