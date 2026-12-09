// let billAmount = prompt('Bill Amount:')
// billAmount = billAmount

// let tipPercentage = prompt('Tip Percentage')
// tipPercentage = tipPercentage
// tipPercentage *=.01
// tipPercentage = tipPercentage*billAmount

// let totalPrice = Number(billAmount)+Number(tipPercentage)

// let priceMessage = `-- Bill Amount --
// Before tip: $${billAmount}
// Tip: $${tipPercentage}
// Total: $${totalPrice}
// `
// console.log(priceMessage)
// console.log('hello')

function slope(x1,y1,x2,y2) {
    const y = y2-y1
    const x = x2-x1

    if (x===0) {
        return NaN
    }

    const slope = x/y
    return slope
}

// console.log(slope(1,3,5,5))

// Arrow Functions
// const [function name] = ([parameters]) => {
//      [body of function]
// }
const slope2 = (x1,y1,x2,y2) => {
    const y = y2-y1
    const x = x2-x1

    if (x===0) {
        return NaN
    }

    const slope = x/y
    return slope
}
// user_slope = slope2(1,2,3,4)
// console.log(user_slope)

// const [function name] = ([parameters]) => [code to be executed]
const tip_calc = (bill_amount, tip_percent) => bill_amount * tip_percent / 100

const tip = tip_calc(100, 20)
// console.log(`The tip is $${tip}`) // String Literal

const f_to_c = (f) => {
    const celcius = (f-32)*5/9
    return celcius
}
const fahrenheit1 = f_to_c(68)
const fahrenheit2 = f_to_c(212)
// console.log(fahrenheit1, fahrenheit2)

const miles_to_km = (miles) => {
    const km = miles*1.609
    return km
}
const mile1 = miles_to_km(5)
const mile2 = miles_to_km(26.2)
// console.log(mile1, mile2)

const calc_total_cost = (price, tax_rate, shipping_fee) => {
    const final_price = price+price*tax_rate+shipping_fee
    return final_price
}
const price = calc_total_cost(50, 0.06, 8)
// console.log(price)

const myPlaylist = ['Song 1','Song 2','Song 3','Song 4']

console.log(myPlaylist, myPlaylist.length)

console.log(myPlaylist[0])
console.log(myPlaylist[2])
console.log(myPlaylist[myPlaylist.length-1])

myPlaylist.push('Song 5')
myPlaylist.unshift('New Song 1')

console.log(myPlaylist, myPlaylist.length)

const lastSong = myPlaylist.pop()

console.log(lastSong)

myPlaylist.splice(1,2,'Replacement Song 2')

console.log(myPlaylist)