// const obj = {
//     name: "vipul",
//     adress: {
//         city: "rajkot",
//         state: "gujarat"
//     }
// }

// const shallow = { ...obj }

// shallow.name = "rahul"
// shallow.adress.city = "porbandar"

// console.log(obj.adress.city);



const obj = {
    name: "vipul",
    adress: {
        city: "rajkot",
        state: "gujarat"
    }
}

const deep = JSON.parse(JSON.stringify(obj));

deep.adress.city = "porbandar";

console.log(obj.adress.city);

