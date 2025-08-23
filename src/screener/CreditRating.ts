import AbstractCreditRating from '../abstracts/AbstractCreditRating';
import { LooseObject } from '../types';

export default class CreditRating extends AbstractCreditRating {
  private creditRating: LooseObject = {};

  public async getCreditRating(): Promise<LooseObject> {
    this.creditRating = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, 1000);
    });
    return this.creditRating;
  }
}
