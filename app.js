    if(process.env.NODE_ENV !="production"){
        require('dotenv').config();
    }
    
    const express= require("express");
    const app=express();
    const path=require("path");
    const port=8080;

    const mongoose = require('mongoose');
    const Listing=require("./models/listing.js");
    const methodOverride=require("method-override");
    const ejsMate=require("ejs-mate");
    app.engine('ejs', ejsMate);
    app.set("view engine","ejs");
    app.set("views",path.join(__dirname,"views"));
    app.use(express.urlencoded({extended:true}));
    app.use(methodOverride("_method"));
    app.use(express.static(path.join(__dirname,"/public")));
    const ExpressError=require("./utils/ExpressError.js");

    const listingRouter= require("./routes/listing.js");
    const reviewRouter=require("./routes/review.js");
    const userRouter= require("./routes/user.js");
    const session= require("express-session");
    const MongoStore = require('connect-mongo').default;

    const flash= require("connect-flash");
    const passport= require("passport");
    const LocalStrategy= require("passport-local");
    const User= require("./models/user.js");

    const dbUrl=process.env.ATLASDB_URL;

    main()
    .then((res)=>{
        console.log("Connection Sucessfull");
    })
    .catch((err)=>{
        console.log(err);
    })

    async function main() {
    await mongoose.connect(dbUrl); //'mongodb://127.0.0.1:27017/wanderfull'
    }

    const store= MongoStore.create({
        mongoUrl:dbUrl,
        crypto:{
            secret=process.env.SECRET,
        },
        touchAfter: 24 * 3600,
    })

    store.on("error",()=>{
        console.log("ERROR in MONGO SESSION STORE",err);
    })
        const sessionOptions={
        store,
        secret:process.env.SECRET,
        resave:false,
        saveUninitialized:true,
        cookie:{
            expires:Date.now()+ 10 * 24 * 60 * 60 * 1000,  //10 days 24 hrs 60 mins 60 sec 60 ms;
            maxAge: 10 * 24 * 60 * 60 * 1000 ,// default expiry date for our cookie 
            httpOnly: true, // this is for the security purpose // prevnting from crossscripting attacks xss
        }
    };



    app.use(session(sessionOptions));
    app.use(flash()); /// we have to use the flash before creating the routes   

    app.use(passport.initialize());
    app.use(passport.session());
    passport.use(new LocalStrategy(User.authenticate()));

    // use static serialize and deserialize of model for passport session support
    passport.serializeUser(User.serializeUser());
    passport.deserializeUser(User.deserializeUser());

    app.use((req,res,next)=>{ // this is the middleware for our local flash
        res.locals.succes= req.flash("success");
        res.locals.err= req.flash("error");
        res.locals.currUser= req.user;
        next();
    })

    // //Demo User passport
    // app.get("/demouser",async(req,res)=>{
    //     let fakeUser= new User({
    //         email:"Stephen@gmail.com",
    //         username:"Stephen-walker", //passport ne automatically user add kr diya
    //     })
    //     let registeredUser=await User.register(fakeUser,"helloguys"); // ye method automatically check kr lega if the username is unique or not 
    //     res.send(registeredUser);
    // })

    //express Router =>
    app.use("/listings",listingRouter);
    app.use("/listings/:id/reviews",reviewRouter);
    app.use("/",userRouter);

    app.use((req, res, next)=>{
        next(new ExpressError(404,"Page Not found!"));
    }); // =>this means jitni bhi incoming req h unke sath m match karo 


    //creating middleware for error handling
    app.use((err,req,res,next)=>{
        let{statusCode=500,message="Something went wrong!"}=err;
        res.status(statusCode).render("error.ejs",{message})
        // res.status(statusCode).send(message);
    })
    app.listen(port,()=>{
        console.log(`app is listening on port ${port}`);
    })

