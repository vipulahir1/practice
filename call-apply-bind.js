const man = { name: "vipul"}

function gereeting(greet, emj){
    console.log(`${greet}, i am ${this.name}, ${emj}`);
    
}

gereeting.call(man, "hello", "fuck you");

// const name = "vipul";

// function greeting(greet, emj){
//     console.log(`${greet}, I am ${name}, ${emj}`);
// }

// greeting("Hello", "😊");