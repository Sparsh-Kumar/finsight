import { LooseObject } from '../types';
import AbstractScreener from './AbstractScreener';

export default abstract class AbstractConcall {
  constructor(protected readonly screener: AbstractScreener) { }
  public abstract getConcall(): LooseObject[] | Promise<LooseObject[]>;
}
