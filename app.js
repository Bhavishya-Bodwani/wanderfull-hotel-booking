const express= require("express");
const app=express();
const path=require("path");
const port=8080;

const mongoose = require('mongoose');
const Listing=require("./models/listing.js");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
app.engine('ejs', ejsMate);


app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"/public")));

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



app.get("/",(req,res)=>{
    res.send("Hi i am root")
})


// app.get("/testListing",async (req,res)=>{
//     let sampleListing= new Listing({
//         title:"My New Villa",
//         descrption:"The villa is situated near the beach",
//         price:1200,
//         location:"calangute,goa",
//         country:"India",
//     })

//     await sampleListing.save()
//     .then((res)=>{
//         console.log(res);
//     })
//     .catch((err)=>{
//         console.log(err);
//     })
//     res.send("Sucessfull testing");
// });

//Index Route
app.get("/listings",async(req,res)=>{
    const allListings= await Listing.find({});
    res.render("listings/index", { allListings });
})

//New Route
app.get("/listings/new",(req,res)=>{
    res.render("listings/new");
})

//Create Route
app.post("/listings",async(req,res)=>{
    // let {title,description,image,price,location,country}=req.body;
    const newListing= new Listing(req.body.listing);
    await newListing.save();    
    res.redirect("/listings");
})

//Show Route
app.get("/listings/:id",async(req,res)=>{
    let {id}= req.params;
    const listing=await Listing.findById(id);
    res.render("listings/show",{listing});
})

//Edit route
app.get("/listings/:id/edit",async(req,res)=>{
    let {id}= req.params;
    const listing= await Listing.findById(id);
    res.render("listings/edit",{ listing });
})

//Update route
app.put("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing}); //basically req.body.listing humare js ki object in which we have all the parameters ... ye reconstruct
    res.redirect(`/listings/${id}`);    
})// reconstruct krke un parameters ko hum individual prmetrs m convert krenge

//Delete Route
app.delete("/listings/:id",async(req,res)=>{
    let {id}= req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
})

app.listen(port,()=>{
    console.log(`app is listening on port ${port}`);
})