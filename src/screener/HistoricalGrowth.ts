import AbstractHistoricalGrowth from '../abstracts/AbstractHistoricalGrowth';
import { LooseObject } from '../types';

export default class HistoricalGrowth extends AbstractHistoricalGrowth {
  public async getHistoricalGrowth(): Promise<LooseObject> {
    return {};
  }
}
