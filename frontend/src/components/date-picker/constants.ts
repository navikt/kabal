import { ENVIRONMENT } from '@/environment';

export const ISO_FORMAT = 'yyyy-MM-dd';
export const PRETTY_FORMAT = 'dd.MM.yyyy';
export const PRETTY_TIME = 'HH:mm:ss';
export const FORMAT = 'yyyy-MM-dd';
export const ISO_DATETIME_FORMAT = "yyyy-MM-dd'T'HH:mm:ss";
export const IS_2027_OR_LATER = !ENVIRONMENT.isProduction || new Date().getFullYear() >= 2027;
