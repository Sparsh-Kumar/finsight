import { HTMLElement } from 'node-html-better-parser';
import AbstractCreditRating from '../abstracts/AbstractCreditRating';
import { LooseObject, CreditRatingItem } from '../types';
import { cleanData } from '../helper';

export default class CreditRating extends AbstractCreditRating {
  private creditRatings: LooseObject[] = [];

  public getCreditRating(): LooseObject {
    const stockData: HTMLElement = this.screener.getStockData();
    const links = Array.from(stockData.querySelectorAll('.documents.credit-ratings ul.list-links li a'));

    links.forEach((a: HTMLElement) => {
      const rating: CreditRatingItem = {
        title: '',
        url: '',
        note: '',
      };
      const url: string = a.getAttribute('href') ?? '';
      const title: string = cleanData((a.text) ?? '');
      const note = cleanData(
        (a.querySelector('.ink-600.smaller'))?.text ?? '',
      );
      rating.url = url;
      rating.title = title;
      rating.note = note;
      if (title || url || note) {
        this.creditRatings.push(rating);
      }
    });
    return this.creditRatings;
  }
}
