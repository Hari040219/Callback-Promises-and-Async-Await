function api(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("API fetched")
            resolve(400)
        },4000)
    })
}

async function getData() {
    await api();
    await api();
}