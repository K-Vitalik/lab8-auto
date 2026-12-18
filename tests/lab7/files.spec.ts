import { test, expect } from './fixtures';
import * as path from 'node:path';
import * as fs from 'node:fs';

test('Upload', async ({ upload }) => {
  await upload.upload(path.join(__dirname, 'files', 'upload-sample.txt'));
  await expect(upload.uploadedFile).toHaveText('upload-sample.txt');
});
test('Download', async ({ download }, info) => {
  await expect(download.firstLink).toBeVisible();
  const file = await download.downloadFirst();
  const target = info.outputPath(path.basename(file.suggestedFilename()));
  await file.saveAs(target);
  expect(fs.existsSync(target)).toBe(true);
  expect(fs.statSync(target).size).toBeGreaterThan(0);
});
