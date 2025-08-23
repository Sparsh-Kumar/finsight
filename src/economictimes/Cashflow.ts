import AbstractCashflow from '../abstracts/AbstractCashFlow';
import { LooseObject } from '../types';

export default class Cashflow extends AbstractCashflow {
  private cashflow: LooseObject = {};

  public async getCashflow(): Promise<LooseObject> {
    this.cashflow = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, 1000);
    });
    return this.cashflow;
  }
}
