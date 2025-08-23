import AbstractQuarterlyResult from '../abstracts/AbstractQuarterlyResult';
import { LooseObject } from '../types';

export default class QuarterlyResult extends AbstractQuarterlyResult {
  private quarterlyResult: LooseObject = {};

  public async getQuarterlyResult(): Promise<LooseObject> {
    this.quarterlyResult = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, 1000);
    });
    return this.quarterlyResult;
  }
}
