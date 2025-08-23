import AbstractBalanceSheet from '../abstracts/AbstractBalanceSheet';
import { LooseObject } from '../types';

export default class BalanceSheet extends AbstractBalanceSheet {
  private balanceSheet: LooseObject = {};

  public async getBalanceSheet(): Promise<LooseObject> {
    this.balanceSheet = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, 1000);
    });
    return this.balanceSheet;
  }
}
