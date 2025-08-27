import { LooseObject } from '../types';
import AbstractScreener from './AbstractScreener';

export default abstract class AbstractAnnualReport {
  constructor(protected readonly screener: AbstractScreener) { }
  public abstract getAnnualReport(): LooseObject[] | Promise<LooseObject[]>;
}
