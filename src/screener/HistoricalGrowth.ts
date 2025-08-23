import AbstractHistoricalGrowth from '../abstracts/AbstractHistoricalGrowth';
import { LooseObject } from '../types';

export default class HistoricalGrowth extends AbstractHistoricalGrowth {
  private historicalGrowth: LooseObject = {};

  public async getHistoricalGrowth(): Promise<LooseObject> {
    this.historicalGrowth = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, 1000);
    });
    return this.historicalGrowth;
  }
}
