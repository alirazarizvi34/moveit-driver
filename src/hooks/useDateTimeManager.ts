import React, {useContext, useState} from 'react';
import moment from 'moment';

type dateType =
  | 'default'
  | 'ordinal_suffix'
  | 'default_with_day'
  | 'only_date'
  | undefined;
const useDateTimeManager = () => {
  const convertToLocal = (utcDate: string, dateType: dateType = 'default') => {
    if (dateType == 'ordinal_suffix') {
      return moment.utc(utcDate).local().format('Do MMM, YY [at] h:mm A');
    } else if (dateType == 'default_with_day') {
      return moment
        .utc(utcDate)
        .local()
        .format('dddd / MMM, DD, YYYY [at] h:mm A');
    } else if (dateType == 'only_date') {
      return moment.utc(utcDate).local().format('dddd / MMM DD, YYYY');
    } else {
      return moment.utc(utcDate).local().format('MMM DD, YYYY / hh:mm A');
    }
  };

  return {
    convertToLocal,
  };
};

export default useDateTimeManager;
