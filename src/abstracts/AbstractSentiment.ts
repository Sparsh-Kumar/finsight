import { LooseObject } from '../types';
import AbstractScreener from './AbstractScreener';

export default abstract class AbstractSentiment {
  constructor(protected readonly screener: AbstractScreener) { }
  public abstract getSentiment(): LooseObject | Promise<LooseObject>;
}
