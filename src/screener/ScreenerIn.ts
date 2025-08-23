import { LooseObject } from '../types';
import AbstractScreener from '../abstracts/AbstractScreener';

export default class ScreenerIn extends AbstractScreener {
  public async getStockDataFromSource(): Promise<LooseObject> {
    return {};
  }
}
