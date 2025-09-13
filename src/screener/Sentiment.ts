import { HTMLElement } from 'node-html-better-parser';
import AbstractSentiment from '../abstracts/AbstractSentiment';
import { LooseObject } from '../types';

export default class Sentiment extends AbstractSentiment {
  private sentiment: LooseObject = {};

  public getSentiment(): LooseObject {
    const stockData: HTMLElement = this.screener.getStockData();
    const analysisSection: HTMLElement = stockData.querySelector('#analysis');
    if (!analysisSection) {
      return { pros: [], cons: [] };
    }
    const pros: string[] = Array.from(analysisSection.querySelectorAll('.pros ul li')).map((li) => (li).text?.trim() ?? '');
    const cons: string[] = Array.from(analysisSection.querySelectorAll('.cons ul li')).map((li) => (li).text?.trim() ?? '');
    this.sentiment.pros = pros;
    this.sentiment.cons = cons;
    return this.sentiment;
  }
}
