import AbstractAnnouncement from '../abstracts/AbstractAnnouncement';
import { LooseObject } from '../types';

export default class Announcement extends AbstractAnnouncement {
  public async getAnnouncements(): Promise<LooseObject> {
    return {};
  }
}
