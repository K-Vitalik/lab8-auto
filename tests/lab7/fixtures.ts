import { test as base, expect } from '@playwright/test';
import { DropdownPage, CheckboxesPage, SliderPage } from './pages/forms.page';
import { TablesPage } from './pages/tables.page';
import { DialogsPage } from './pages/dialogs.page';
import { UploadPage, DownloadPage } from './pages/files.page';
import { WindowsPage, IframePage } from './pages/windows.page';
import { DynamicPage } from './pages/dynamic.page';
import { DragPage } from './pages/drag.page';

type Pages = {
  dropdown: DropdownPage; checkboxes: CheckboxesPage; slider: SliderPage;
  tables: TablesPage; dialogs: DialogsPage;
  upload: UploadPage; download: DownloadPage;
  windows: WindowsPage; iframe: IframePage;
  dynamic: DynamicPage; drag: DragPage;
};
export const test = base.extend<Pages>({
  dropdown: async ({ page }, use) => { const p = new DropdownPage(page); await p.open(); await use(p); },
  checkboxes: async ({ page }, use) => { const p = new CheckboxesPage(page); await p.open(); await use(p); },
  slider: async ({ page }, use) => { const p = new SliderPage(page); await p.open(); await use(p); },
  tables: async ({ page }, use) => { const p = new TablesPage(page); await p.open(); await use(p); },
  dialogs: async ({ page }, use) => { const p = new DialogsPage(page); await p.open(); await use(p); },
  upload: async ({ page }, use) => { const p = new UploadPage(page); await p.open(); await use(p); },
  download: async ({ page }, use) => { const p = new DownloadPage(page); await p.open(); await use(p); },
  windows: async ({ page }, use) => { const p = new WindowsPage(page); await p.open(); await use(p); },
  iframe: async ({ page }, use) => { const p = new IframePage(page); await p.open(); await use(p); },
  dynamic: async ({ page }, use) => { const p = new DynamicPage(page); await p.open(); await use(p); },
  drag: async ({ page }, use) => { const p = new DragPage(page); await p.open(); await use(p); },
});
export { expect };
