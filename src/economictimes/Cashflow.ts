import AbstractCashflow from '../abstracts/AbstractCashFlow';
import { LooseObject } from '../types';

export default class Cashflow extends AbstractCashflow {
  public async getCashflow(): Promise<LooseObject> {
    return {};
  }
}
