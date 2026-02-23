let Jeison = "lleva la lleva"
let Anastasia = "no lleva la lleva"
let Marlon = "no lleva la lleva"
let Sapuy = "no lleva la lleva"

switch (true) {
  case (Jeison === "lleva la lleva" && Anastasia === "lleva la lleva"):
    console.log("Anastasia lleva la lleva")
    break;

  case (Jeison === "lleva la lleva" && Marlon === "lleva la lleva"):
    console.log("Marlon lleva la lleva")
    break;

  case (Jeison === "lleva la lleva" && Sapuy === "lleva la lleva"):
    console.log("Sapuy lleva la lleva")
    break;

  default:
    console.log("Nadie más lleva la lleva")
}
