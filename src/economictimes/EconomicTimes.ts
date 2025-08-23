import { LooseObject } from '../types';
import AbstractScreener from '../abstracts/AbstractScreener';

export default class EconomicTimes extends AbstractScreener {
  public async getStockDataFromSource(): Promise<LooseObject> {
    this.stockData = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, 1000);
    });
    return this.stockData;
  }
}
