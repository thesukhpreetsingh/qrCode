let qrCode = require("qrcode");

let web = "https://google.com" //  you can add any complex JSON app and you can allow your camera to scan and hit the api with required params.

qrCode.toString(web, {type:"terminal"}, function(err,code){
    console.log(code)
})

let imageName = web.split("//")[1].split(".")[0]
qrCode.toFile(`web-${imageName}.png`,web, function(err, data){
    if (err) return console.log("err ",err)
        else console.log("Done")
})