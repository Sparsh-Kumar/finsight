import { LooseObject } from '../types';
import { toNumber, cellsOfRow } from '../helper';

export default class CommonTable {
  private static readonly ids: LooseObject = {
    'balance-sheet': 'balance-sheet',
    'cash-flow': 'cash-flow',
    ratios: 'ratios',
    'profit-and-loss': 'profit-loss',
    peers: 'peers',
    quarters: 'quarters',
    'shareholding-quarterly': 'quarterly-shp',
    'shareholding-yearly': 'yearly-shp',
  };

  private static getFilteredInformation(
    information: LooseObject[] = [],
    fieldsToConsider: string[] = [],
    id = '',
  ): LooseObject[] {
    const hash: Record<string, number[]> = {};
    let selectedInformation: LooseObject[] = [];
    let selectedIndexes: number[] = [];
    const firstIndexes: number[] = [];
    const lastIndexes: number[] = [];
    const isShareholdingInformationRequested: boolean = id && ['shareholding-quarterly', 'shareholding-yearly'].includes(id);
    const filteredInformation = information.filter((info: LooseObject) => {
      const { name = '', values = [] } = info as { name?: string; values?: unknown[] };
      return (
        !!name
        && fieldsToConsider.includes(name.toLowerCase())
        && Array.isArray(values)
        && values.length > 0
      );
    });
    if (isShareholdingInformationRequested) {
      for (let i = 0; i < filteredInformation?.length; i += 1) {
        const { name = '' } = filteredInformation[i] as { name?: string, values?: unknown[] };
        if (!hash[name]) hash[name] = [i];
        else hash[name].push(i);
      }
    }
    const keys = Object.keys(hash);
    for (let i = 0; i < keys?.length; i += 1) {
      const key = keys[i];
      const values: number[] = hash[key];
      if (values?.length) {
        firstIndexes.push((values[0]));
        lastIndexes.push((values[values.length - 1]));
      }
    }
    if (id && id === 'shareholding-quarterly') {
      selectedIndexes = firstIndexes;
    } else if (id && id === 'shareholding-yearly') {
      selectedIndexes = lastIndexes;
    }
    selectedInformation = selectedIndexes?.map((i) => filteredInformation[i]);
    return isShareholdingInformationRequested ? selectedInformation : filteredInformation;
  }

  private static mapYearsToValues(
    years: string[] = [],
    values: (string | number | null)[] = [],
  ) {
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

  public static extractCorrectProfitAndLossInformation(
    updatedInformation: { name?: string, values: LooseObject[] }[],
  ): { values: LooseObject[] }[] {
    const filteredUpdatedInformation: { name?: string, values: LooseObject[] }[] = [];
    const hash = {};
    for (let i = 0; i < updatedInformation?.length; i += 1) {
      const { name = '', values = [] } = updatedInformation[i];
      hash[name] = values;
    }
    const keys = Object.keys(hash);
    for (let i = 0; i < keys?.length; i += 1) {
      const key = keys[i];
      filteredUpdatedInformation.push({
        name: key,
        values: (hash[key] as LooseObject[]),
      });
    }
    return filteredUpdatedInformation;
  }

  public static extractCommonTableInformation(
    stockData: LooseObject = {},
    fieldsToConsider: string[] = [],
    id = 'balance-sheet',
  ): LooseObject {
    const qsel = stockData.querySelector as ((sel: string) => unknown) | undefined;
    let table = (qsel?.call(
      stockData,
      `#${(this.ids[id] as string)} [data-result-table] > table.data-table`,
    ) ?? null) as LooseObject;
    if (id.startsWith('shareholding')) {
      table = (qsel?.call(
        stockData,
        `#${this.ids[id] as string} table`,
      ) ?? null) as LooseObject;
    }

    const qselAll = stockData.querySelectorAll as ((sel: string) => unknown[]) | undefined;
    const tableRows = (qselAll?.call(stockData, 'tr') ?? []) as LooseObject[];

    const qselAllTh = (
      table?.querySelectorAll as ((sel: string) => unknown[]) | undefined
    ) ?? undefined;
    const thNodes = (qselAllTh?.call(table, 'th') ?? []) as LooseObject[];
    const years = thNodes
      .map(
        (th: LooseObject) => ((th as { innerText?: string; text?: string }).innerText
          || (th as { text?: string }).text
          || ''),
      )
      .map((s) => s.replace(/\s+/g, ' ').trim())
      .filter((year) => !!year);

    const information = tableRows.map((tr: LooseObject) => {
      const cells = cellsOfRow(tr);
      const name = (cells[0] || '').replace(/\s*\+\s*$/, '');
      const values = cells.slice(1).map((c) => toNumber(c));
      return { name, values };
    });

    const filteredInformation = this.getFilteredInformation(information, fieldsToConsider, id);

    let updatedInformation: {
      name?: string,
      values: LooseObject[]
    }[] = filteredInformation.map((info: LooseObject) => {
      const { values = [] } = info as { values?: (string | number | null)[] };
      const modifiedInformation = this.mapYearsToValues(years, values);
      return { ...info, values: modifiedInformation };
    });

    // In case id is profit-loss
    if (id === 'profit-and-loss') {
      updatedInformation = this.extractCorrectProfitAndLossInformation(updatedInformation);
    }
    return updatedInformation;
  }
}
