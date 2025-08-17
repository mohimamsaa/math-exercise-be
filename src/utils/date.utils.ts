import * as moment from 'moment';

export class DateUtils {
  private static instance: DateUtils;
  private constructor() {}

  static getInstance() {
    if (!DateUtils.instance) {
      DateUtils.instance = new DateUtils();
    }
    return DateUtils.instance;
  }

  static differenceInDays(date1: Date, date2: Date): number {
    const moment1 = moment(date1);
    const moment2 = moment(date2);
    return moment1.diff(moment2, 'days');
  }
}
