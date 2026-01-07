alert("Reload you page")

// var part start ==========

//  var varName = "value or data type"
var headeing = "Header Text"
console.log(headeing);

// var varNumberName = Number 

var tSize = 21
console.log(tSize)

// var varName = Boolean 
var HeadertextBig =true 


// var স্কোপের ভিতরে বাইরে ২ টা কাজ করবে console.log ()
{
    var amarbasay = "feni"
}
console.log(amarbasay);

{
    var feniKothai = "fulgazi"
    console.log(feniKothai);
    
}
// var part end ==========



// let part start========== let এক রকম ২ বার নেওয়া যাই না 
// let name = Number  start
let x = 22
x = 23
console.log(x)
// let name = Number end

// let স্কোপের ভিতরে console.log () য়ে কাজ করে। বাইরে না 
{
    let x =24
    let y = 25
    console.log(x);
    console.log(y);
    console.log(x+y);   
}

{
    let x  =2004
    console.log(x)
}

{
    let amarbari ="Feni"
    console.log(amarbari)
}

{
    let name = "Abu Sayeed"
    console.log("amar name",name)
}
{
    let myName ="sayeed "
    console.log("amar Name"+myName)
}

{
    let myName ="sayeed "
    console.log("amar Name"+ " " +myName)
}


{
    let name ="Sayeed"
    console.log(typeof name)
}
{
    let CII =2507 
    console.log(typeof CII)
}

{
    let x =100
    let y =50
    let z =60
    console.log(x+y)
    console.log(x-z)
    console.log(x/z)
    console.log(x*y)
}
// let part end =========



// const part start
// const শুধু একবার কাজ করবে ২ বার করবে না (let মত ভিন্ন রকম ব্যবহার করা যাই না ) 
const headerTextSize =60
console.log(headerTextSize);

// const part end 


// namtaNumber part start

{
    let namtaNumber =10
    let number = "Namta"
    console.log( number)
    console.log(namtaNumber+" "+"x"+" "+"1"+" "+"="+" "+namtaNumber*1 )
    console.log(namtaNumber+" "+"x"+" "+"2"+" "+"="+" "+namtaNumber*2 )
    console.log(namtaNumber+" "+"x"+" "+"3"+" "+"="+" "+namtaNumber*3 )
    console.log(namtaNumber+" "+"x"+" "+"4"+" "+"="+" "+namtaNumber*4 )
    console.log(namtaNumber+" "+"x"+" "+"5"+" "+"="+" "+namtaNumber*5 )
    console.log(namtaNumber+" "+"x"+" "+"6"+" "+"="+" "+namtaNumber*6 )
    console.log(namtaNumber+" "+"x"+" "+"7"+" "+"="+" "+namtaNumber*7 )
    console.log(namtaNumber+" "+"x"+" "+"8"+" "+"="+" "+namtaNumber*8 )
    console.log(namtaNumber+" "+"x"+" "+"9"+" "+"="+" "+namtaNumber*9 )
    console.log(namtaNumber+" "+"x"+" "+"10"+" "+"="+" "+namtaNumber*10 )

}
// namtaNumber part end