import AbstractPeerComparison from '../abstracts/AbstractPeerComparison';
import { LooseObject } from '../types';

export default class PeerComparison extends AbstractPeerComparison {
  public async getPeerComparison(): Promise<LooseObject> {
    return {};
  }
}
