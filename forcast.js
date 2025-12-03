const { error } = require("console")
const request=require("request")
const forcast=(latitude,longtitude,callback)=>{
    const url="http://api.weatherapi.com/v1/current.json?key=f6880316c4ad423eb06110356252911&q="+latitude +","+longtitude
    request ({url,json:true},(error,response)=>{
if(error){
    callback("unable to connect weather api service",undefined)
}
else if(response.body.error){
    callback(response.body.error.message,undefined)
}
else{
    callback(undefined,response.body.current.temp_c)
}
    })
}
module.exports=forcast
