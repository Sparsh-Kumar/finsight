import AbstractQuarterlyResult from '../abstracts/AbstractQuarterlyResult';
import { LooseObject } from '../types';
import CommonTable from './CommonTable';

export default class QuarterlyResult extends AbstractQuarterlyResult {
  private quarterlyResult: LooseObject = {};

  private readonly fieldsToConsider: string[] = [
    'sales',
    'expenses',
    'operating profit',
    'opm %',
    'other income',
    'interest',
    'depreciation',
    'profit before tax',
    'tax %',
    'net profit',
    'eps in rs',
  ];

  public getQuarterlyResult(): LooseObject {
    const stockData = this.screener.getStockData();
    const updatedInformation = CommonTable.extractCommonTableInformation(
      stockData,
      this.fieldsToConsider,
      'quarters',
    );
    this.quarterlyResult.information = updatedInformation;
    return this.quarterlyResult;
  }
}
