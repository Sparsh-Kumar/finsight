import AbstractPeerComparison from '../abstracts/AbstractPeerComparison';
import { LooseObject } from '../types';
import CommonTable from './CommonTable';

export default class PeerComparison extends AbstractPeerComparison {
  private peerComparison: LooseObject = {};

  private readonly fieldsToConsider: string[] = [
  ];

  // This is not working.
  public getPeerComparison(): LooseObject {
    const stockData = this.screener.getStockData();
    const updatedInformation = CommonTable.extractCommonTableInformation(
      stockData,
      this.fieldsToConsider,
      'peers',
    );
    this.peerComparison.information = updatedInformation;
    return this.peerComparison;
  }
}
