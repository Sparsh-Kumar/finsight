import { LooseObject } from '../types';

export default abstract class AbstractScreener {
  public readonly stockData: LooseObject = {};
  public abstract getStockDataFromSource(): Promise<LooseObject>;
}
