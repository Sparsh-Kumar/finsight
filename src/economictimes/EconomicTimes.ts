import AbstractScreener from '../abstracts/AbstractScreener';

export default class EconomicTimes extends AbstractScreener {
  public async getStockDataFromSource(): Promise<void> {
    this.stockData = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, 1000);
    });
  }
}
