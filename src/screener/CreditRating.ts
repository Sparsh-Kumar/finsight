import AbstractCreditRating from '../abstracts/AbstractCreditRating';
import { LooseObject } from '../types';

export default class CreditRating extends AbstractCreditRating {
  public async getCreditRating(): Promise<LooseObject> {
    return {};
  }
}
