import AbstractAnnouncement from '../abstracts/AbstractAnnouncement';
import { LooseObject } from '../types';

export default class Announcement extends AbstractAnnouncement {
  private announcement: LooseObject[] = [];

  public async getAnnouncements(): Promise<LooseObject[]> {
    this.announcement = await new Promise((resolve) => {
      setTimeout(() => {
        resolve([]);
      }, 1000);
    });
    return this.announcement;
  }
}
