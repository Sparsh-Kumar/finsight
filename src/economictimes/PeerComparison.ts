import AbstractPeerComparison from '../abstracts/AbstractPeerComparison';
import { LooseObject } from '../types';

export default class PeerComparison extends AbstractPeerComparison {
  private peerComparison: LooseObject = {};

  public async getPeerComparison(): Promise<LooseObject> {
    this.peerComparison = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, 1000);
    });
    return this.peerComparison;
  }
}
