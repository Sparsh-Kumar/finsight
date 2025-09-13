import AbstractRatio from '../abstracts/AbstractRatio';
import { LooseObject } from '../types';
import CommonTable from './CommonTable';

export default class Ratio extends AbstractRatio {
  private ratio: LooseObject = {};

  private readonly fieldsToConsider: string[] = [
    'debtor days',
    'inventory days',
    'days payable',
    'cash conversion cycle',
    'working capital days',
    'roce %',
    'roe %',
  ];

  public getRatio(): LooseObject {
    const stockData = this.screener.getStockData();
    const updatedInformation = CommonTable.extractCommonTableInformation(
      stockData,
      this.fieldsToConsider,
      'ratios',
    );
    this.ratio.information = updatedInformation;
    return this.ratio;
  }
}
