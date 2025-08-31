import { LooseObject } from '../types';
import AbstractScreener from './AbstractScreener';

export default abstract class AbstractRatio {
  constructor(protected readonly screener: AbstractScreener) { }
  public abstract getRatio(): LooseObject | Promise<LooseObject>;
}
