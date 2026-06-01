import moment from 'moment'

const dateUtils = () => {
  // 年
  const addYears = (date, amount = 1) => {
    const _date = moment(new Date(date))
    return _date.add(amount, 'y')
  }
  // 季度
  const addQuarters = (date, amount = 1) => {
    const _date = moment(new Date(date))
    return _date.add(amount, 'Q')
  }
  // 月
  const addMonths = (date, amount = 1) => {
    const _date = moment(new Date(date))
    return _date.add(amount, 'M')
  }

  // 周
  const addWeeks = (date, amount = 1) => {
    const _date = moment(new Date(date))
    return _date.add(amount, 'w')
  }

  // 日
  const addDays = (date, amount = 1) => {
    const _date = moment(new Date(date))
    return _date.add(amount, 'd')
  }

  // 时
  const addHours = (date, amount = 1) => {
    const _date = moment(new Date(date))
    return _date.add(amount, 'h')
  }
  // 分
  const addMinutes = (date, amount = 1) => {
    const _date = moment(new Date(date))
    return _date.add(amount, 'm')
  }
  // 秒
  const addSeconds = (date, amount = 1) => {
    const _date = moment(new Date(date))
    return _date.add(amount, 's')
  }
  // 毫秒
  const addMillisecond = (date, amount = 1) => {
    const _date = moment(new Date(date))
    return _date.add(amount, 'ms')
  }

  // 格式化
  const format = (date, formatStr) => {
    const _date = moment(new Date(date))
    return _date.format(formatStr)
  }
  return {
    addYears,
    addQuarters,
    addMonths,
    addWeeks,
    addDays,
    addHours,
    addMinutes,
    addSeconds,
    addMillisecond,
    format
  }
}

export default dateUtils()
