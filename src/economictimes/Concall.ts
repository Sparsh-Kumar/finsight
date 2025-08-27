import AbstractConcall from '../abstracts/AbstractConcall';
import { LooseObject } from '../types';

export default class Concall extends AbstractConcall {
  private concall: LooseObject[] = [];

  public async getConcall(): Promise<LooseObject[]> {
    this.concall = await new Promise((resolve) => {
      setTimeout(() => {
        resolve([]);
      }, 1000);
    });
    return this.concall;
  }
}
