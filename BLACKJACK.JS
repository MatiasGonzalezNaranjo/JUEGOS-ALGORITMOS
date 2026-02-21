let carta_1 = Math.floor(math.random()*10) + 1
let carta_2 = Math.floor(math.random()*10) + 1

console.log ("carta 1" = carta_1)
console.log ("carta 2" = carta_2)

let suma = (carta_1 + carta_2)

console.log ("suma total" = suma)

if (suma > 21) {console.log ("te pasaste bro")
} else if (suma === 21) {console.log ("BLACKJACK, ganaste bro")
} else if (suma <= 20) {console.log ("te plantas bro")
} else {console.log ("pides bro")}