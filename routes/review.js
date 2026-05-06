// Here i have restructured the review routes wit the help of express.Router

const expresss=require("express");
const router=expresss.Router({mergeParams:true});
const wrapAsync= require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const Listing=require("../models/listing.js");
const Review=require("../models/reviews.js"); //here we have to use (..) double dots because we have to access the parent folder
const {validateReview, isLoggedIn, isreviewAuthor}=require("../middleware.js");
const { postReviewroute } = require("../controllers/reviews.js");
const reviewController=require("../controllers/reviews.js"); 

    //Post Reviews Route
    router.post("/",validateReview,isLoggedIn,wrapAsync(reviewController.createReview));

    //Delete Review Route
    router.delete("/:reviewId",isLoggedIn,isreviewAuthor,wrapAsync(reviewController.destroyReview));

    module.exports=router