export type LooseObject = {
  [key: string]: any;
};

export type AnnouncementResponse = {
  title: string;
  url: string;
  note: string;
};

export type CreditRatingItem = {
  title: string;
  url: string;
  note: string;
};

export enum SourceType {
  SCREENER = 'SCREENER',
  ECONOMIC_TIMES = 'ECONOMIC_TIMES',
};
