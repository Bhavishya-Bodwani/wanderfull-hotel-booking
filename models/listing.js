const mongoose=require("mongoose");

const Schema= mongoose.Schema;

const listingSchema= new Schema({
    title:{
        type:String,
        required:true,
    },
    description:{
        type:String,
    },
    image:{
        type:String,
        default:"https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        set:(v)=> {
   if(!v) return "https://unsplash.com/photos/mountains-at-sunset-with-colorful-clouds-over-water-lXiU_b9hMb4";
   if(typeof v === "object") return v.url;
   return v;
}

    },
    price:{
        type:Number,
    },
    country:{
        type:String
    },
    location:{
        type:String
    },
})


const Listing= mongoose.model("Listing",listingSchema);
module.exports=Listing;
