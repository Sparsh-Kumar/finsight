import { LooseObject } from '../types';
import AbstractScreener from './AbstractScreener';

export default abstract class AbstractPeerComparison {
  constructor(protected readonly screener: AbstractScreener) { }
  public abstract getPeerComparison(): LooseObject | Promise<LooseObject>;
}
