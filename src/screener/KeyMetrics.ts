import AbstractKeyMetrics from '../abstracts/AbstractKeyMetrics';
import { LooseObject } from '../types';

export default class KeyMetrics extends AbstractKeyMetrics {
  public async getKeyMetrics(): Promise<LooseObject> {
    return {};
  }
}
