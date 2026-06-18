const mongoose=require("mongoose");

const movieSchema=new mongoose.Schema({

title:{
type:String,
required:true
},

director:{
type:String,
required:true
},

releaseYear:{
type:Number,
required:true
},

spiritAnimal:String,

magicLevel:Number,

favoriteCharacter:String,

mood:String,

watchStatus:{
type:String,
default:"Planning"
},

personalNotes:String,

poster:String,

createdBy:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
}

},
{
timestamps:true
});

module.exports=mongoose.model("Movie",movieSchema);