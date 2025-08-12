import { OrderStatus } from "./interfaces/order-status";
import { MessageSender } from "../services/messaging";
import { ShoppingCart } from "./shopping-cart";

export class Order {
  private _orderStatus: OrderStatus = "open";

  constructor(
    private readonly cart: ShoppingCart,
    private readonly messageSender: MessageSender,
  ) {}

  get orderStatus(): OrderStatus {
    return this._orderStatus;
  }

  checkout() {
    if (this.cart.isEmpty()) {
      console.log("Seu carrinho está vazio");
      return;
    }

    this.messageSender.sendMessage(
      `Seu pedido com o total de ${this.cart.total(10)} foi recebido.`,
    );
    this.saveOrder();
    this.changeOrderStatus();
    this.cart.clearItems();
  }

  saveOrder() {
    console.log("Pedido salvo.");
  }

  getOrderStatus() {
    return this._orderStatus;
  }

  changeOrderStatus() {
    this._orderStatus = "closed";
  }
}
