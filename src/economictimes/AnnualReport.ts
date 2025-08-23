import AbstractAnnualReport from '../abstracts/AbstractAnnualReport';
import { LooseObject } from '../types';

export default class AnnualReport extends AbstractAnnualReport {
  public async getAnnualReport(): Promise<LooseObject> {
    return {};
  }
}
