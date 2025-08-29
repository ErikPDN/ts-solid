import { Discount } from "./discount";
import { CartItem } from "./interfaces/cart-item";
import { ShoppingCartProtocol } from "./interfaces/shopping-cart-protocol";

export class ShoppingCart implements ShoppingCartProtocol {
  private readonly _items: CartItem[] = [];
  private readonly _defaultDiscount: number = 0;

  constructor(private readonly discount: Discount) { }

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
    const itemsPrice = this._items.reduce(
      (total, item) => total + item.price,
      0,
    );

    const finalTotal = this.discount.calculate(itemsPrice);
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
