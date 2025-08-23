import AbstractProfitAndLoss from '../abstracts/AbstractProfitAndLoss';
import { LooseObject } from '../types';

export default class ProfitAndLoss extends AbstractProfitAndLoss {
  public async getProfitAndLoss(): Promise<LooseObject> {
    return {};
  }
}
