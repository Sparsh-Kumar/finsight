import { LooseObject } from '../types';
import AbstractScreener from './AbstractScreener';

export default abstract class AbstractCashflow {
  constructor(protected readonly screener: AbstractScreener) { }
  public abstract getCashflow(): LooseObject | Promise<LooseObject>;
}
