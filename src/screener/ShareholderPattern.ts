import AbstractShareholderPattern from '../abstracts/AbstractShareholderPattern';
import { LooseObject } from '../types';
import CommonTable from './CommonTable';

export default class ShareholderPattern extends AbstractShareholderPattern {
  private shareholderPattern: LooseObject = {
    information: {
      yearly: [],
      quarterly: [],
    },
  };

  private readonly fieldsToConsider: string[] = [
    'promoters',
    'fiis',
    'diis',
    'government',
    'public',
    'others',
    'no. of shareholders',
  ];

  public getShareholderPattern(): LooseObject {
    const stockData = this.screener.getStockData();
    const updatedYearlyInformation = CommonTable.extractCommonTableInformation(
      stockData,
      this.fieldsToConsider,
      'shareholding-yearly',
    );
    const updatedQuarterlyInformation = CommonTable.extractCommonTableInformation(
      stockData,
      this.fieldsToConsider,
      'shareholding-quarterly',
    );
    this.shareholderPattern.information.yearly = updatedYearlyInformation;
    this.shareholderPattern.information.quarterly = updatedQuarterlyInformation;
    return this.shareholderPattern;
  }
}
