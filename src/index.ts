import ScreenerIn from './screener/ScreenerIn';
// import Announcement from './screener/Announcement';
// import AnnualReport from './screener/AnnualReport';
// import Concall from './screener/Concall';
// import BalanceSheet from './screener/BalanceSheet';
// import Cashflow from './screener/Cashflow';
// import { LooseObject } from './types';

const main = async () => {
  const screener = new ScreenerIn('AXISBANK');
  await screener.syncStockDataFromSource();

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
};

main().then(() => {

}).catch(() => {

});
