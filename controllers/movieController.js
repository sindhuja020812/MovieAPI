const Movie=require("../models/Movie");

const cloudinary=require("../config/cloudinary");

const getMovies=async(req,res)=>{

const movies=await Movie.find();

res.json(movies);

};

const getMovie=async(req,res)=>{

const movie=await Movie.findById(req.params.id);

res.json(movie);

};

const addMovie=async(req,res)=>{

try{

let imageUrl="";

if(req.file){

const result=await cloudinary.uploader.upload(

req.file.path

);

imageUrl=result.secure_url;

}

const movie=await Movie.create({

...req.body,

poster:imageUrl,

createdBy:req.user.id

});

res.status(201).json(movie);

}

catch(error){

res.status(500).json({

message:error.message

});

}

};

const updateMovie=async(req,res)=>{

const movie=await Movie.findByIdAndUpdate(

req.params.id,

req.body,

{new:true}

);

res.json(movie);

};

const deleteMovie=async(req,res)=>{

await Movie.findByIdAndDelete(

req.params.id

);

res.json({

message:"Movie deleted"

});

};

module.exports={

getMovies,

getMovie,

addMovie,

updateMovie,

deleteMovie

};