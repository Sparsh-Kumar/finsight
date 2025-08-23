import AbstractConcall from '../abstracts/AbstractConcall';
import { LooseObject } from '../types';

export default class Concall extends AbstractConcall {
  public async getConcall(): Promise<LooseObject> {
    return {};
  }
}
