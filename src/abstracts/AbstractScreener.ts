import { HTMLElement } from 'node-html-better-parser';

export default abstract class AbstractScreener {
  protected stockData: HTMLElement = null;
  protected stockDataLoaded: boolean = false;

  constructor(protected readonly stockTicker: string) { }

  public abstract syncStockDataFromSource(): Promise<void>;
  public abstract isStockDataLoaded(): boolean;
  public getStockData(): HTMLElement {
    return this.stockData;
  }
}
