import axios from 'axios';
import { parse, HTMLElement } from 'node-html-better-parser';
import AbstractScreener from '../abstracts/AbstractScreener';

export default class ScreenerIn extends AbstractScreener {
  private readonly _baseUrl: string = 'https://www.screener.in/company/{{}}/consolidated';

  public async syncStockDataFromSource(): Promise<void> {
    const slug: string = encodeURIComponent(this.stockTicker.trim().toUpperCase());
    const apiEndpoint: string = this._baseUrl.replace('{{}}', slug);
    const { data: consolidated } = await axios.get<string>(apiEndpoint);
    this.stockData = <HTMLElement>(parse(consolidated));
    this.stockDataLoaded = true;
  }

  public isStockDataLoaded(): boolean {
    return this.stockDataLoaded;
  }
}
