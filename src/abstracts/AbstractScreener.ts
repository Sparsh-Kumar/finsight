import { LooseObject } from '../types';

export default abstract class AbstractScreener {
  protected stockData: LooseObject = {};

  constructor(protected readonly stockTicker: string) { }
  public abstract getStockDataFromSource(): Promise<LooseObject>;
}
