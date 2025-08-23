import AbstractBalanceSheet from '../abstracts/AbstractBalanceSheet';
import { LooseObject } from '../types';

export default class BalanceSheet extends AbstractBalanceSheet {
  public async getBalanceSheet(): Promise<LooseObject> {
    return {};
  }
}
