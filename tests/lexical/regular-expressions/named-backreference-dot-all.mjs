const pair = /<(?<slot>\d)+>.*?<\/\k<slot>>/su;
export default [pair.test("<7>top\nbottom</7>")];
