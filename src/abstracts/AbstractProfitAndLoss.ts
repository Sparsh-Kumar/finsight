import { LooseObject } from '../types';
import AbstractScreener from './AbstractScreener';

export default abstract class AbstractProfitAndLoss {
  constructor(protected readonly screener: AbstractScreener) { }
  public abstract getProfitAndLoss(): LooseObject | Promise<LooseObject>;
}
