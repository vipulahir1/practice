const data = new Promise((resolve, reject) => {
    let foertry = true
    if(foertry){
        resolve("successfully tried")
    }
    else{
        reject("unseccessfully tried")
    }
})

async function getdata() {
    try{
        const res = await data;
        console.log(res);
        
    }
    catch(err){
        console.log(err);
        
    }
    
}

getdata()