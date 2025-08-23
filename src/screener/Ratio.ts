import AbstractRatio from '../abstracts/AbstractRatio';
import { LooseObject } from '../types';

export default class Ratio extends AbstractRatio {
  private ratio: LooseObject = {};

  public async getRatio(): Promise<LooseObject> {
    this.ratio = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, 1000);
    });
    return this.ratio;
  }
}
