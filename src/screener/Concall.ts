import AbstractConcall from '../abstracts/AbstractConcall';
import { LooseObject } from '../types';
import { cleanData, pickUrl } from '../helper';

export default class Concall extends AbstractConcall {
  private concall: LooseObject[] = [];

  public getConcall(): LooseObject[] {
    const stockData = this.screener.getStockData();

    const qsa = stockData.querySelectorAll as ((sel: string) => unknown[]) | undefined;
    const listItems = (qsa?.call(stockData, '.documents.concalls ul.list-links > li') ?? []) as LooseObject[];

    listItems.forEach((listItem: LooseObject) => {
      const period = cleanData(
        ((listItem.querySelector as (sel: string) => LooseObject | null)?.(
          '.nowrap',
        )?.text as string) ?? '',
      );

      const item: LooseObject = { period };
      const parts = (listItem.querySelectorAll as (sel: string) => unknown[])?.(
        'a,button,div.concall-link',
      ) as unknown as LooseObject[];

      parts.forEach((el: LooseObject) => {
        const label = cleanData((el.text as string) ?? '').toLowerCase();
        if (!label) {
          return;
        }

        if (label.includes('transcript')) {
          const url = pickUrl(el);
          if (url) item.transcript = url;
        } else if (label.includes('notes')) {
          const url = pickUrl(el);
          if (url) item.notes = url;
        } else if (label.includes('ppt')) {
          const url = pickUrl(el);
          if (url) item.ppt = url;
        } else if (label.includes('rec') || label.includes('recording')) {
          const url = pickUrl(el);
          if (url) item.recording = url;
        }
      });

      if (
        item.period
        || item.transcript
        || item.notes
        || item.ppt
        || item.recording
      ) {
        this.concall.push(item);
      }
    });

    return this.concall;
  }
}
