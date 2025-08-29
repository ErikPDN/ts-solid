import { MessageSenderProtocol } from "./interfaces/message-sender-protocol";
import { OrderStatus } from "./interfaces/order-status";
import { ShoppingCartProtocol } from "./interfaces/shopping-cart-protocol";

export class Order {
  private _orderStatus: OrderStatus = "open";

  constructor(
    private readonly cart: ShoppingCartProtocol,
    private readonly messageSender: MessageSenderProtocol,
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
      `Seu pedido com o total de ${this.cart.total()} foi recebido.`,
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
