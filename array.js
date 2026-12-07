originalPrices=[450,20,45,30,65]
let prices= originalPrices.map((val)=>{
    return val+150
})
console.log("after adding 150:",prices)
let filteredprices=prices.filter((cost)=>{
    return cost>50&&cost<450
})
console.log("filtering values:",filteredprices)

let total=filteredprices.reduce((x,acc)=>{
    return x+acc;
})
console.log("total:",total)