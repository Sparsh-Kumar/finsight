import AbstractShareholderPattern from '../abstracts/AbstractShareholderPattern';
import { LooseObject } from '../types';

export default class ShareholderPattern extends AbstractShareholderPattern {
  public async getShareholderPattern(): Promise<LooseObject> {
    return {};
  }
}
