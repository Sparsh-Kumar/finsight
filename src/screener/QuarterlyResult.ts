import AbstractQuarterlyResult from '../abstracts/AbstractQuarterlyResult';
import { LooseObject } from '../types';

export default class QuarterlyResult extends AbstractQuarterlyResult {
  public async getQuarterlyResult(): Promise<LooseObject> {
    return {};
  }
}
