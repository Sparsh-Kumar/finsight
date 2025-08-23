import { LooseObject } from '../types';
import AbstractScreener from './AbstractScreener';

export default abstract class AbstractBalanceSheet {
  constructor(protected readonly screener: AbstractScreener) { }
  public abstract getBalanceSheet(): Promise<LooseObject>;
}
