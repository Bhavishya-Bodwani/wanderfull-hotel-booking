const Listing=require("./models/listing");
const Review=require("./models/reviews.js");
const ExpressError=require("./utils/ExpressError.js");
const {listingSchema,reviewSchema}=require("./schema.js");

module.exports.isLoggedIn= (req,res,next)=>{
    // console.log(req.user);
    console.log(req.path,"....",req.originalUrl);
    if(!req.isAuthenticated()){ // check ki current session m user ki info stored h ya nhi 
            
            req.session.redirectUrl=req.originalUrl  // agar user login nhi h to original url save krwa lo 
            req.flash("error","Only the owner of this listing can edit it!");
            return res.redirect("/login");
        }
        next()
}

module.exports.saveRedirectUrl= (req,res,next)=>{ // it is a middleware
    if(req.session.redirectUrl){
        res.locals.redirectUrl= req.session.redirectUrl
    }
    next();
}

module.exports.isOwner = async(req,res,next) =>{
    let {id}=req.params;
        let listing= await Listing.findById(id);

        
    //listing exists
    if (!listing) {
        req.flash("error", "Listing not found");
        return res.redirect("/listings");
    }

    //user exists
    if (!res.locals.currUser) {
        req.flash("error", "You must be logged in");
        return res.redirect("/login");
    }

        if(!listing.owner._id.equals(res.locals.currUser._id)){
            req.flash("error","you dont have permission to edit it");
             return res.redirect(`/listings/${id}`);
        }
        next();
}

module.exports.validateListing = async(req,res,next)=>{
 let { error } = listingSchema.validate(req.body);
        
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
            throw new ExpressError(400, errMsg);
    } else {
        next();
    }
}

module.exports.validateReview=async(req,res,next)=>{
  
    let { error } = reviewSchema.validate(req.body);
        
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
            throw new ExpressError(400, errMsg);
    } else {
        next();
    }  
}


module.exports.isreviewAuthor= async(req,res,next) =>{
    let {id,reviewId}=req.params;
        let review= await Review.findById(reviewId);

        if(!review.author.equals(res.locals.currUser._id)){
            req.flash("error","you are not the author of this review");
             return res.redirect(`/listings/${id}`);
        }
        next();
}

           