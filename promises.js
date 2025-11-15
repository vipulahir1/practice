const fetchData = new Promise((resolve, reject) => {
    let success = false;
    if (success) {
        resolve("Data received!");
    } else {
        reject("Error occurred!");
    }
});

fetchData
    .then(function(result){
        console.log(result);
        
    })
    .catch(function(error){
        console.log(error);
        
    })