import { MessageSender } from "./services/messaging";
import { Order } from "./entities/order";
import { ShoppingCart } from "./entities/shopping-cart";
import { Discount, TenPercentDiscount } from "./entities/discount";
import { MessageSenderProtocol } from "./entities/interfaces/message-sender-protocol";

const tenPercentDiscount = new TenPercentDiscount();
const messageSender = new MessageSender();
const shoppingCart = new ShoppingCart(tenPercentDiscount);
shoppingCart.addItem({ name: "Camiseta", price: 49.9 });
shoppingCart.addItem({ name: "Caderno", price: 9.9 });
shoppingCart.addItem({ name: "Lápis", price: 1.59 });

class MessagingMock implements MessageSenderProtocol {
  sendMessage(message: string): void {
     console.log(message); 
  }
}

const msgMock = new MessagingMock();
msgMock.sendMessage("Faz o L grandão!");

const order = new Order(shoppingCart, messageSender);

shoppingCart.printItems();
console.log(shoppingCart.total());
console.log(order.getOrderStatus());
order.checkout();
console.log(order.getOrderStatus());
