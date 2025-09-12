import { LooseObject } from '../types';
import AbstractScreener from './AbstractScreener';

export default abstract class AbstractQuarterlyResult {
  constructor(protected readonly screener: AbstractScreener) { }
  public abstract getQuarterlyResult(): LooseObject | Promise<LooseObject>;
}
