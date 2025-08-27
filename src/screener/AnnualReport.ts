import AbstractAnnualReport from '../abstracts/AbstractAnnualReport';
import { LooseObject } from '../types';
import { cleanData } from '../helper';

export default class AnnualReport extends AbstractAnnualReport {
  private annualReport: LooseObject[] = [];

  public getAnnualReport(): LooseObject[] {
    const stockData = this.screener.getStockData();

    const anchors = ((stockData.querySelectorAll as (sel: string) => unknown[])?.(
      '.annual-reports ul.list-links li a',
    ) ?? []) as LooseObject[];

    anchors.forEach((a: LooseObject) => {
      const urlRaw = (a.getAttribute as (name: string) => string | null)?.('href') ?? '';
      const url = (typeof urlRaw === 'string' ? urlRaw : '').replace(/^\\+/, '');
      const source = cleanData(
        ((a.querySelector as (sel: string) => LooseObject | null)?.(
          '.ink-600.smaller',
        )?.text as string) ?? '',
      );
      let title = cleanData((a.text as string) ?? '');
      if (source) title = cleanData(title.replace(source, ''));
      if (title || url) {
        this.annualReport.push({ title, url, source });
      }
    });

    return this.annualReport;
  }
}
