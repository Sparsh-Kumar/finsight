import AbstractProfitAndLoss from '../abstracts/AbstractProfitAndLoss';
import { LooseObject } from '../types';

export default class ProfitAndLoss extends AbstractProfitAndLoss {
  private profitAndLoss: LooseObject = {};

  public async getProfitAndLoss(): Promise<LooseObject> {
    this.profitAndLoss = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, 1000);
    });
    return this.profitAndLoss;
  }
}
