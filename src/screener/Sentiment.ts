import AbstractSentiment from '../abstracts/AbstractSentiment';
import { LooseObject } from '../types';

export default class Sentiment extends AbstractSentiment {
  private sentiment: LooseObject = {};

  public async getSentiment(): Promise<LooseObject> {
    this.sentiment = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, 1000);
    });
    return this.sentiment;
  }
}
