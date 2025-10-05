// สร้าง โมดูล commonJS
let data1 = 'Hi'

const data2 = 'Hollo'

function showhey(){
    console.log('Hey');
}

const sum = (n1, n2) => {
    return n1 + n2
}

module.exports = {
data1,
data2,
showhey,
sum
}
