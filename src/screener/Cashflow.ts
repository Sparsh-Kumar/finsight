import AbstractCashflow from '../abstracts/AbstractCashFlow';
import { LooseObject } from '../types';
import CommonTable from './CommonTable';

export default class Cashflow extends AbstractCashflow {
  private cashflow: LooseObject = {};

  private readonly fieldsToConsider: string[] = [
    'cash from operating activity',
    'cash from investing activity',
    'cash from financing activity',
    'net cash flow',
  ];

  public getCashflow(): LooseObject {
    const stockData = this.screener.getStockData();
    const updatedInformation = CommonTable.extractCommonTableInformation(
      stockData,
      this.fieldsToConsider,
      'cash-flow',
    );
    this.cashflow.information = updatedInformation;
    return this.cashflow;
  }
}
