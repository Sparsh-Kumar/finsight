import ScreenerIn from './screener/ScreenerIn';
// import Announcement from './screener/Announcement';
// import AnnualReport from './screener/AnnualReport';
// import BalanceSheet from './screener/BalanceSheet';
// import Cashflow from './screener/Cashflow';
// import Concall from './screener/Concall';
// import Ratio from './screener/Ratio';
// import ShareholderPattern from './screener/ShareholderPattern';

// import PeerComparison from './screener/PeerComparison';

// import QuarterlyResult from './screener/QuarterlyResult';
// import ProfitAndLoss from './screener/ProfitAndLoss';
// import Sentiment from './screener/Sentiment';
// import CreditRating from './screener/CreditRating';
// import ShareholderPattern from './screener/ShareholderPattern';
// import { LooseObject } from './types';

const main = async () => {
  const screener = new ScreenerIn('INFY');
  await screener.syncStockDataFromSource();

  /*
  const shareholder = new ShareholderPattern(screener);
  console.log(shareholder.getShareholderPattern());
  */

  /*
  const creditRating = new CreditRating(screener);
  console.log(creditRating.getCreditRating());
  */

  /*
  const sentiment = new Sentiment(screener);
  console.log(sentiment.getSentiment());
  */

  /*
  const quarterlyResult = new QuarterlyResult(screener);
  console.log(quarterlyResult.getQuarterlyResult());
  */

  /*
  const profitAndLoss = new ProfitAndLoss(screener);
  console.log(profitAndLoss.getProfitAndLoss());
  */

  /*
  const peerComparison = new PeerComparison(screener);
  console.log(peerComparison.getPeerComparison());
  */

  /*
  const announcement = new Announcement(screener);
  console.log(announcement.getAnnouncements())
  */

  /*
  const annualReport = new AnnualReport(screener);
  console.log(annualReport.getAnnualReport())
  */

  /*
  const concall = new Concall(screener);
  console.log(concall.getConcall());
  */

  /*
  const balanceSheet = new BalanceSheet(screener);
  const balanceSheetInformation: LooseObject = balanceSheet.getBalanceSheet();
  for (const information of balanceSheetInformation.information) {
    console.log(information);
  }
  */

  /*
  const cashflow = new Cashflow(screener);
  const cashflowInformation: LooseObject = cashflow.getCashflow();
  for (const information of cashflowInformation.information) {
    console.log(information);
  }
  */

  /*
  const ratio = new Ratio(screener);
  const ratioInformation: LooseObject = ratio.getRatio();
  for (const information of ratioInformation.information) {
    console.log(information);
  }
  */

  /*
  const shareholderPattern = new ShareholderPattern(screener);
  const shareholderInformation: LooseObject = shareholderPattern.getShareholderPattern();
  for (const information of shareholderInformation.information) {
    console.log(information);
  }
  */
};

main().then(() => {

}).catch(() => {

});
