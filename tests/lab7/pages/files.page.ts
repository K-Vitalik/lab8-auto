import type { Page, Locator, Download } from '@playwright/test';

export class UploadPage {
  private readonly input: Locator;
  private readonly submit: Locator;
  readonly uploadedFile: Locator;
  constructor(private readonly page: Page) {
    this.input = page.locator('#file-upload');
    this.submit = page.locator('#file-submit');
    this.uploadedFile = page.locator('#uploaded-files');
  }
  async open() { await this.page.goto('/upload'); }
  async upload(file: string) {
    await this.input.setInputFiles(file);
    await this.submit.click();
  }
}

export class DownloadPage {
  readonly firstLink: Locator;
  constructor(private readonly page: Page) {
    this.firstLink = page.locator('#content a').first();
  }
  async open() { await this.page.goto('/download'); }
  async downloadFirst(): Promise<Download> {
    const pending = this.page.waitForEvent('download');
    await this.firstLink.click();
    return pending;
  }
}
