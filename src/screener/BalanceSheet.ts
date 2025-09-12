import AbstractBalanceSheet from '../abstracts/AbstractBalanceSheet';
import { LooseObject } from '../types';
import CommonTable from './CommonTable';

export default class BalanceSheet extends AbstractBalanceSheet {
  private balanceSheet: LooseObject = {};

  private readonly fieldsToConsider: string[] = [
    'equity capital',
    'reserves',
    'deposits',
    'borrowing',
    'other liabilities',
    'total liabilities',
    'fixed assets',
    'cwip',
    'investments',
    'other assets',
    'total assets',
  ];

  public getBalanceSheet(): LooseObject {
    const stockData = this.screener.getStockData();
    const updatedInformation = CommonTable.extractCommonTableInformation(
      stockData,
      this.fieldsToConsider,
      'balance-sheet',
    );
    this.balanceSheet.information = updatedInformation;
    return this.balanceSheet;
  }
}
