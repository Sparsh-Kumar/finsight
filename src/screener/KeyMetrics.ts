import AbstractKeyMetrics from '../abstracts/AbstractKeyMetrics';
import { LooseObject } from '../types';

export default class KeyMetrics extends AbstractKeyMetrics {
  private keyMetrics: LooseObject = {};

  public async getKeyMetrics(): Promise<LooseObject> {
    this.keyMetrics = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, 1000);
    });
    return this.keyMetrics;
  }
}
