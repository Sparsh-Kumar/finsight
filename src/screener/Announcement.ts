import AbstractAnnouncement from '../abstracts/AbstractAnnouncement';
import { LooseObject } from '../types';
import { cleanData } from '../helper';

export default class Announcement extends AbstractAnnouncement {
  private announcement: LooseObject[] = [];

  public getAnnouncements(): LooseObject[] {
    const stockData = this.screener.getStockData();

    const qsa = stockData.querySelectorAll as ((sel: string) => unknown[]) | undefined;
    const links: LooseObject[] = (qsa?.call(stockData, '#company-announcements-tab ul.list-links li a') ?? []) as LooseObject[];

    links.forEach((a: LooseObject) => {
      const url = (a.getAttribute as (name: string) => string | null)?.('href') ?? '';
      const note = cleanData(
        ((a.querySelector as (sel: string) => LooseObject | null)?.(
          '.ink-600.smaller',
        )?.text as string) ?? '',
      );
      let title = cleanData((a.text as string) ?? '');
      if (note) {
        title = cleanData(title.replace(note, ''));
      }
      if (title || url || note) {
        this.announcement.push({ title, url, note });
      }
    });

    return this.announcement;
  }
}
