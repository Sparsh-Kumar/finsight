import AbstractShareholderPattern from '../abstracts/AbstractShareholderPattern';
import { LooseObject } from '../types';

export default class ShareholderPattern extends AbstractShareholderPattern {
  private shareholderPattern: LooseObject = {};

  public async getShareholderPattern(): Promise<LooseObject> {
    this.shareholderPattern = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, 1000);
    });
    return this.shareholderPattern;
  }
}
