import axios from 'axios';
import { parse, HTMLElement } from 'node-html-better-parser';
import { LooseObject } from '../types';
import AbstractScreener from '../abstracts/AbstractScreener';

export default class ScreenerIn extends AbstractScreener {
  private readonly _baseUrl: string = 'https://www.screener.in/company/{{}}/consolidated';

  public async getStockDataFromSource(): Promise<LooseObject> {
    const slug: string = encodeURIComponent(this.stockTicker.trim().toUpperCase());
    const apiEndpoint: string = this._baseUrl.replace('{{}}', slug);
    const { data: consolidated } = await axios.get<string>(apiEndpoint);
    const parsedHtml: HTMLElement = <HTMLElement>(parse(consolidated));
    console.log(parsedHtml);
    return {};
  }
}
