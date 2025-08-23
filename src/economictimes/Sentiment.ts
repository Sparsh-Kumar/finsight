import AbstractSentiment from '../abstracts/AbstractSentiment';
import { LooseObject } from '../types';

export default class Sentiment extends AbstractSentiment {
  public async getSentiment(): Promise<LooseObject> {
    return {};
  }
}
