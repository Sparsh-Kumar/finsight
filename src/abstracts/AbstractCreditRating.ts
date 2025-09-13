import { LooseObject } from '../types';
import AbstractScreener from './AbstractScreener';

export default abstract class AbstractCreditRating {
  constructor(protected readonly screener: AbstractScreener) { }
  public abstract getCreditRating(): LooseObject | Promise<LooseObject>;
}
