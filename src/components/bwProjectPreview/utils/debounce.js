/**
 * @description 防抖
 * @author zjx
 * @export
 * @class Debounce
 */
export default class Debounce {
  constructor(time) {
    this.timeStamp = 0;
    this.intervalTime = time || this.intervalTime;
  }

  exec() {
    const timeStamp = new Date().getTime()
    if ((timeStamp - this.timeStamp) > this.intervalTime) {
      this.timeStamp = timeStamp
      return true
    }

    return false
  }
}