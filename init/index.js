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
    await Listing.insertMany(initdata.data);
    console.log("data is sucessfully initialized");
}   

initDb();
