// สร้าง โมดูล commonJS
let info1 = 'Hi'

const info2 = 'Hollo'

function displayHey(){
    console.log('Hey');
}

const total = (n1, n2) => {
    return n1 + n2
}

module.exports.info1 = info2
module.exports.info2 = info2
module.exports.displayHey = displayHey
module.exports.total = total
