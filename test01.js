// สร้าง โมดูล commonJS
const sau01 = require('./dti-wow.js')
const {displayHey, total} = requiret('./dti-woo.js')


console.log(sau01.data1);
console.log(sau01.data2);

sau01.data1 = 'ei ei'
console.log(sau01.data1);

console.log(sau01.sum(10, 20));

console.log('-------------------');

displayHey()
console.log(total(10, 20));