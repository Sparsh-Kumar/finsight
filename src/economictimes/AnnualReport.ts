import AbstractAnnualReport from '../abstracts/AbstractAnnualReport';
import { LooseObject } from '../types';

export default class AnnualReport extends AbstractAnnualReport {
  private annualReport: LooseObject[] = [];

  public async getAnnualReport(): Promise<LooseObject[]> {
    this.annualReport = await new Promise((resolve) => {
      setTimeout(() => {
        resolve([]);
      }, 1000);
    });
    return this.annualReport;
  }
}
