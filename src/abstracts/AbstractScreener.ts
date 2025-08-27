import { LooseObject } from '../types';

export default abstract class AbstractScreener {
  protected stockData: LooseObject = {};

  constructor(protected readonly stockTicker: string) { }

  public abstract syncStockDataFromSource(): Promise<void>;
  public getStockData(): LooseObject {
    return this.stockData;
  }
}
