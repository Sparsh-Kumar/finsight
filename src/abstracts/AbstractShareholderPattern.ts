import { LooseObject } from '../types';
import AbstractScreener from './AbstractScreener';

export default abstract class AbstractShareholderPattern {
  constructor(protected readonly screener: AbstractScreener) { }
  public abstract getShareholderPattern(): LooseObject | Promise<LooseObject>;
}
