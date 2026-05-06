//Here i have restructured the listing routes with the help of express Router

const express= require("express");
const router= express.Router();
const wrapAsync= require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js");   // this(..) means we have to go to parent directory
const {isLoggedIn,isOwner,validateListing}= require("../middleware.js");

const ListingController= require("../controllers/listings.js");

const multer  = require('multer');
const {storage}=require("../cloudconfig.js");

const upload = multer({ storage }) // automatically ye upload folder create kr dega or usme humari files ko save krwa dega 

        router.route("/")
        .get(wrapAsync(ListingController.index))
        .post(isLoggedIn,
              upload.single('listing[image]'),
              validateListing,
              wrapAsync(ListingController.createListings))

         //New Route
        router.get("/new",isLoggedIn,ListingController.renderNewForm);

        router.route("/:id")
        .put(isLoggedIn,isOwner,
             upload.single('listing[image]'),
             validateListing,
             wrapAsync(ListingController.updateListings))// reconstruct krke un parameters ko hum individual prmetrs m convert krenge
        .delete(isLoggedIn,
                isOwner,
                wrapAsync(ListingController.deleteListings))
        .get(wrapAsync(ListingController.showListings));


       

        //joi -> individual fields k upar validation ko apply krta h for eg: location price image description etc 

        //Edit route
        router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(ListingController.editListings));
  
        module.exports=router;