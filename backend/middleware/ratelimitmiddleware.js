const reatelimit=require("express-rate-limit")
const limiter=reatelimit({
    windowMs:1*60*1000,
    limit:5,
    message:{
        success:false,
        message:"to many request try after something"
    },
    standardHeaders:"draft-8",
    legacyHeaders:false 
})
module.exports=limiter;