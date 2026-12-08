
import { test, expect } from '../fixtures/greet_fixture';
import { people } from '../test_data/people';


for (const { name, expected } of people) {
  test(`greets ${name}`, async ({ greet }) => {
    await greet.open(name);
    await expect(greet.greeting).toHaveText(expected);
  });
}


people.forEach(({ name, expected }) => {
  test.describe(`greeting ${name}`, () => {
    test.beforeEach(async ({ greet }) => {
      await greet.open(name);
    });

    test('shows the heading', async ({ greet }) => {
      await expect(greet.greeting).toHaveText(expected);
    });
  });
});
