import { CartItem } from "./interfaces/cart-item";

export class ShoppingCart {
  private readonly _items: CartItem[] = [];
  private readonly _defaultDiscount: number = 0;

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

  total(discount?: number) {
    const itemsPrice = this._items.reduce(
      (total, item) => total + item.price,
      0,
    );

    const finalTotal = discount
      ? itemsPrice - itemsPrice * (discount / 100)
      : itemsPrice - itemsPrice * (this._defaultDiscount / 100);

    return finalTotal.toFixed(2);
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
