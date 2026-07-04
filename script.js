const movies=[

{title:"Avengers",genre:"Action"},
{title:"Iron Man",genre:"Action"},
{title:"Captain America",genre:"Action"},
{title:"John Wick",genre:"Action"},
{title:"Batman",genre:"Action"},

{title:"Titanic",genre:"Romance"},
{title:"The Notebook",genre:"Romance"},
{title:"La La Land",genre:"Romance"},
{title:"Me Before You",genre:"Romance"},

{title:"Interstellar",genre:"Sci-Fi"},
{title:"Inception",genre:"Sci-Fi"},
{title:"The Matrix",genre:"Sci-Fi"},
{title:"Avatar",genre:"Sci-Fi"},

{title:"Harry Potter",genre:"Fantasy"},
{title:"The Hobbit",genre:"Fantasy"},
{title:"Lord of the Rings",genre:"Fantasy"},

{title:"Toy Story",genre:"Animation"},
{title:"Frozen",genre:"Animation"},
{title:"Finding Nemo",genre:"Animation"},
{title:"Kung Fu Panda",genre:"Animation"}

];

const select=document.getElementById("movieSelect");

movies.forEach(movie=>{

let option=document.createElement("option");
option.value=movie.title;
option.innerHTML=movie.title;
select.appendChild(option);

});

function recommendMovie(){

let selected=select.value;

if(selected==="Select a Movie"){

alert("Please select a movie.");
return;

}

let current=movies.find(movie=>movie.title===selected);

let recommendations=movies.filter(movie=>

movie.genre===current.genre &&
movie.title!==current.title

);

let result=document.getElementById("result");

result.innerHTML="<h2>🎯 Recommended Movies</h2>";

recommendations.forEach(movie=>{

result.innerHTML+=`

<div class="card">

<h3>${movie.title}</h3>

<p>Genre : ${movie.genre}</p>

</div>

`;

});

}