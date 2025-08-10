import { CartItem } from "./interfaces/cart-item"

export class ShoppingCart {
  private readonly _items: CartItem[] = [];

  addItem(item: CartItem) {
    this._items.push(item);
  }

  removeItem(index: number) {
    this._items.splice(index, 1);
  }

  printItems() {
    for (const item of this._items) {
      console.log(item);
    }
  }

  total() {
    return this._items
      .reduce((total, item) => (total += item.price), 0)
      .toFixed(2);
  }

  isEmpty() {
    return this._items.length === 0;
  }

  clearItems() {
    this._items.length = 0;  
  }

  get items() {
    return this._items;
  }
}

