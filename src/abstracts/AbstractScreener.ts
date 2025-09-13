import { HTMLElement } from 'node-html-better-parser';

export default abstract class AbstractScreener {
  protected stockData: HTMLElement = null;

  constructor(protected readonly stockTicker: string) { }

  public abstract syncStockDataFromSource(): Promise<void>;
  public getStockData(): HTMLElement {
    return this.stockData;
  }
}
