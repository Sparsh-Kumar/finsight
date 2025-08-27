import AbstractBalanceSheet from '../abstracts/AbstractBalanceSheet';
import { toNumber, cellsOfRow } from '../helper';
import { LooseObject } from '../types';

export default class BalanceSheet extends AbstractBalanceSheet {
  private balanceSheet: LooseObject = {};

  private fieldsToConsider: string[] = [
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

  private getFilteredInformation(information: LooseObject[] = []): LooseObject[] {
    const filteredInformation = information.filter((info: LooseObject) => {
      const { name = '', values = [] } = info as { name?: string; values?: unknown[] };
      return (
        !!name
        && this.fieldsToConsider.includes(name.toLowerCase())
        && Array.isArray(values)
        && values.length > 0
      );
    });
    return filteredInformation;
  }

  private static mapYearsToValues(years: string[] = [], values: (string | number | null)[] = []) {
    const modifiedValues: LooseObject[] = [];
    if (years.length !== values.length) {
      throw new Error('Cannot map years to values as length of years and values are not same.');
    }
    years.forEach((year, i) => {
      const value = values[i];
      modifiedValues.push({ year, value });
    });
    return modifiedValues;
  }

  public getBalanceSheet(): LooseObject {
    const stockData = this.screener.getStockData();

    const qsel = stockData.querySelector as ((sel: string) => unknown) | undefined;
    const balanceSheetTable = (qsel?.call(
      stockData,
      '#balance-sheet [data-result-table] > table.data-table',
    ) ?? null) as LooseObject;

    const qselAll = stockData.querySelectorAll as ((sel: string) => unknown[]) | undefined;
    const balanceSheetTableRows = (qselAll?.call(stockData, 'tr') ?? []) as LooseObject[];

    const qselAllTh = (
      balanceSheetTable?.querySelectorAll as ((sel: string) => unknown[]) | undefined
    ) ?? undefined;
    const thNodes = (qselAllTh?.call(balanceSheetTable, 'th') ?? []) as LooseObject[];

    const years = thNodes
      .map(
        (th: LooseObject) => ((th as { innerText?: string; text?: string }).innerText
            || (th as { text?: string }).text
            || ''),
      )
      .map((s) => s.replace(/\s+/g, ' ').trim())
      .filter((year) => !!year);

    const information = balanceSheetTableRows.map((tr: LooseObject) => {
      const cells = cellsOfRow(tr);
      const name = (cells[0] || '').replace(/\s*\+\s*$/, '');
      const values = cells.slice(1).map((c) => toNumber(c));
      return { name, values };
    });

    const filteredInformation = this.getFilteredInformation(information);

    const updatedInformation = filteredInformation.map((info: LooseObject) => {
      const { values = [] } = info as { values?: (string | number | null)[] };
      const modifiedInformation = BalanceSheet.mapYearsToValues(years, values);
      return { ...info, values: modifiedInformation };
    });

    this.balanceSheet.information = updatedInformation;
    return this.balanceSheet;
  }
}
