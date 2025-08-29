import { CartItem } from "./cart-item";

export interface ShoppingCartProtocol {
  items: Readonly<CartItem[]>;

  addItem(item: CartItem): void;

  removeItem(index: number): void;

  printItems(): void;

  total(): string;

  isEmpty(): boolean;

  clearItems(): void;
}
