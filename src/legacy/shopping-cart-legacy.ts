type CartItem = {
  name: string;
  price: number;
};

export class ShoppingCartLegacy {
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
    return this._items.reduce((total, item) => 
      total += item.price 
    , 0).toFixed(2)
  }
}

const shoppingCart = new ShoppingCartLegacy();
shoppingCart.addItem({ name: "Camiseta", price: 49.90 });
shoppingCart.addItem({ name: "Caderno", price: 9.9 });
shoppingCart.addItem({ name: "Lápis", price: 1.59 });

shoppingCart.printItems();
console.log(shoppingCart.total())
