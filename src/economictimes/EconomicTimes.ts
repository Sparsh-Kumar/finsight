import AbstractScreener from '../abstracts/AbstractScreener';

export default class EconomicTimes extends AbstractScreener {
  public async syncStockDataFromSource(): Promise<void> {
    this.stockData = await new Promise((resolve) => {
      setTimeout(() => {
        resolve(null);
      }, 1000);
    });
  }

  public isStockDataLoaded(): boolean {
    return this.stockDataLoaded;
  }
}
