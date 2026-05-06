const mongoose= require("mongoose");
const initdata= require("./data.js");
const Listing=require("../models/listing.js");

main()
.then((res)=>{
    console.log("Connection Sucessfull");
})
.catch((err)=>{
    console.log(err);
})

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderfull');
}

const initDb=async()=>{
    await Listing.deleteMany({});
    initdata.data =initdata.data.map((obj)=>({
        ...obj, owner:"69ea0e0168a1b5e787e02c90"
    }));// mpa function humare original array m changes nhi krta blki ye to ek new array create krta h or usme changes krta h 
    
    await Listing.insertMany(initdata.data);
    console.log("data is sucessfully initialized");
}   

initDb();
