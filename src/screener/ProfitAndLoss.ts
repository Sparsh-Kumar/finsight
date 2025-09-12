import AbstractProfitAndLoss from '../abstracts/AbstractProfitAndLoss';
import { LooseObject } from '../types';
import CommonTable from './CommonTable';

export default class ProfitAndLoss extends AbstractProfitAndLoss {
  private profitAndLoss: LooseObject = {};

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
    'dividend payout %',
  ];

  public getProfitAndLoss(): LooseObject {
    const stockData = this.screener.getStockData();
    const updatedInformation = CommonTable.extractCommonTableInformation(
      stockData,
      this.fieldsToConsider,
      'profit-and-loss',
    );
    this.profitAndLoss.information = updatedInformation;
    return this.profitAndLoss;
  }
}
