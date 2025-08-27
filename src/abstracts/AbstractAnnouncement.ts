import { LooseObject } from '../types';
import AbstractScreener from './AbstractScreener';

export default abstract class AbstractAnnouncement {
  constructor(protected readonly screener: AbstractScreener) { }
  public abstract getAnnouncements(): LooseObject[] | Promise<LooseObject[]>;
}
