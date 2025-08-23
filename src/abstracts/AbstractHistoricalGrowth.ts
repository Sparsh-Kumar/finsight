import { LooseObject } from '../types';
import AbstractScreener from './AbstractScreener';

export default abstract class AbstractHistoricalGrowth {
  constructor(protected readonly screener: AbstractScreener) { }
  public abstract getHistoricalGrowth(): Promise<LooseObject>;
}
