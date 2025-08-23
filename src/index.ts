import ScreenerIn from './screener/ScreenerIn';

const main = async () => {
  const screener = new ScreenerIn('AXISBANK');
  await screener.getStockDataFromSource();
};

main().then(() => {

}).catch(() => {

});
