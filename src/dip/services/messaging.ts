import { MessageSenderProtocol } from "../entities/interfaces/message-sender-protocol";

export class MessageSender implements MessageSenderProtocol{
  sendMessage(message: string) {
    console.log(message);
  }
}
