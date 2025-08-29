export abstract class Discount {
  protected discount = 0;

  calculate(price: number) {
    return price - price * this.discount;
  }
}

export class TenPercentDiscount extends Discount {
  protected readonly discount: number = 0.1;
}
