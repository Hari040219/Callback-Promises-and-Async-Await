function api(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("API fetched")
            resolve("api fetched")
        },4000)
    })
}

async function getData() {
    console.log("fetching api")
    await api();
     console.log("fetching api")
    await api();
}
getData()