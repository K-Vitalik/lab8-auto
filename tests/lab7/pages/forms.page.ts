import type { Page, Locator } from '@playwright/test';

export class DropdownPage {
  readonly list: Locator;
  readonly selected: Locator;
  constructor(private readonly page: Page) {
    this.list = page.locator('#dropdown');
    this.selected = this.list.locator('option:checked');
  }
  async open() { await this.page.goto('/dropdown'); }
  async select(value: string) { await this.list.selectOption(value); }
}

export class CheckboxesPage {
  readonly boxes: Locator;
  readonly first: Locator;
  readonly second: Locator;
  constructor(private readonly page: Page) {
    this.boxes = page.getByRole('checkbox');
    this.first = this.boxes.nth(0);
    this.second = this.boxes.nth(1);
  }
  async open() { await this.page.goto('/checkboxes'); }
  async setFirstOnly() { await this.first.check(); await this.second.uncheck(); }
}

export class SliderPage {
  private readonly slider: Locator;
  readonly value: Locator;
  constructor(private readonly page: Page) {
    this.slider = page.getByRole('slider');
    this.value = page.locator('#range');
  }
  async open() { await this.page.goto('/horizontal_slider'); }
  async moveFromStart(steps: number) {
    await this.slider.press('Home');
    for (let i = 0; i < steps; i++) await this.slider.press('ArrowRight');
  }
}
