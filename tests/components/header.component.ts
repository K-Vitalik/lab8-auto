import type { Locator } from '@playwright/test';
import { CartIcon } from './cart-icon.component';
import { Sidebar } from './sidebar.component';

export class Header {
  readonly cart: CartIcon;
  readonly menu: Sidebar;

  constructor(root: Locator) {
    this.cart = new CartIcon(root.locator('.shopping_cart_container'));
    this.menu = new Sidebar(root.locator('#menu_button_container'));
  }
}
