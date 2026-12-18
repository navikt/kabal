import { subDays, subYears } from 'date-fns';
import { ENVIRONMENT } from '@/environment';

export const ISO_FORMAT = 'yyyy-MM-dd';
export const PRETTY_FORMAT = 'dd.MM.yyyy';
export const PRETTY_TIME = 'HH:mm:ss';
export const FORMAT = 'yyyy-MM-dd';
export const ISO_DATETIME_FORMAT = "yyyy-MM-dd'T'HH:mm:ss";
export const IS_2027_OR_LATER = !ENVIRONMENT.isProduction || new Date().getFullYear() >= 2027;

// https://nav-it.slack.com/archives/G01CTUC8LSU/p1670942880406489?thread_ts=1670942111.313009&cid=G01CTUC8LSU
export const ALMOST_ONE_YEAR_AGO = subDays(new Date(), 360);
export const TWO_YEARS_AGO = subYears(new Date(), 2);
export const THREE_YEARS_AGO = subYears(new Date(), 3);
export const FIVE_YEARS_AGO = subYears(new Date(), 5);
