import ScreenerIn from './screener/ScreenerIn';
import Announcement from './screener/Announcement';
import AnnualReport from './screener/AnnualReport';
import BalanceSheet from './screener/BalanceSheet';
import Cashflow from './screener/Cashflow';
import Concall from './screener/Concall';
import Ratio from './screener/Ratio';
import ShareholderPattern from './screener/ShareholderPattern';
import QuarterlyResult from './screener/QuarterlyResult';
import ProfitAndLoss from './screener/ProfitAndLoss';
import Sentiment from './screener/Sentiment';
import CreditRating from './screener/CreditRating';
import { LooseObject, SourceType } from './types';
import EconomicTimes from './economictimes/EconomicTimes';

export default class ScreenerInformation {
  private sourceType!: ScreenerIn | EconomicTimes;

  private shareholderPattern!: ShareholderPattern;

  private creditRating!: CreditRating;

  private sentiment!: Sentiment;

  private quarterlyResult!: QuarterlyResult;

  private profitAndLoss!: ProfitAndLoss;

  private announcement!: Announcement;

  private annualReport!: AnnualReport;

  private concall!: Concall;

  private balanceSheet!: BalanceSheet;

  private cashflow!: Cashflow;

  private ratio!: Ratio;

  private readonly ticker: string;

  private readonly source: SourceType;

  constructor(ticker: string, source: SourceType = SourceType.SCREENER) {
    if (!ticker) throw new Error('Ticker cannot be empty.');
    this.ticker = ticker;
    this.source = source;
  }

  private async ensureDataLoaded(): Promise<void> {
    if (!this.sourceType) {
      if (this.source === SourceType.SCREENER) {
        this.sourceType = new ScreenerIn(this.ticker);
      } else {
        this.sourceType = new EconomicTimes(this.ticker);
      }

      if (!this.sourceType.isStockDataLoaded()) {
        await this.sourceType.syncStockDataFromSource();
      }

      this.shareholderPattern = new ShareholderPattern(this.sourceType);
      this.creditRating = new CreditRating(this.sourceType);
      this.sentiment = new Sentiment(this.sourceType);
      this.quarterlyResult = new QuarterlyResult(this.sourceType);
      this.profitAndLoss = new ProfitAndLoss(this.sourceType);
      this.announcement = new Announcement(this.sourceType);
      this.annualReport = new AnnualReport(this.sourceType);
      this.concall = new Concall(this.sourceType);
      this.balanceSheet = new BalanceSheet(this.sourceType);
      this.cashflow = new Cashflow(this.sourceType);
      this.ratio = new Ratio(this.sourceType);
    } else if (!this.sourceType.isStockDataLoaded()) {
      await this.sourceType.syncStockDataFromSource();
    }
  }

  public async getShareholdingPattern(): Promise<LooseObject> {
    await this.ensureDataLoaded();
    return this.shareholderPattern.getShareholderPattern();
  }

  public async getCreditRatings(): Promise<LooseObject> {
    await this.ensureDataLoaded();
    return this.creditRating.getCreditRating();
  }

  public async getSentiments(): Promise<LooseObject> {
    await this.ensureDataLoaded();
    return this.sentiment.getSentiment();
  }

  public async getQuarterlyResults(): Promise<LooseObject> {
    await this.ensureDataLoaded();
    return this.quarterlyResult.getQuarterlyResult();
  }

  public async getProfitAndLoss(): Promise<LooseObject> {
    await this.ensureDataLoaded();
    return this.profitAndLoss.getProfitAndLoss();
  }

  public async getAnnouncements(): Promise<LooseObject> {
    await this.ensureDataLoaded();
    return this.announcement.getAnnouncements();
  }

  public async getAnnualReport(): Promise<LooseObject> {
    await this.ensureDataLoaded();
    return this.annualReport.getAnnualReport();
  }

  public async getConcall(): Promise<LooseObject> {
    await this.ensureDataLoaded();
    return this.concall.getConcall();
  }

  public async getBalanceSheet(): Promise<LooseObject> {
    await this.ensureDataLoaded();
    return this.balanceSheet.getBalanceSheet();
  }

  public async getCashflow(): Promise<LooseObject> {
    await this.ensureDataLoaded();
    return this.cashflow.getCashflow();
  }

  public async getRatio(): Promise<LooseObject> {
    await this.ensureDataLoaded();
    return this.ratio.getRatio();
  }
}
