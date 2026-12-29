// Margins quote deck: select a quote, move through the deck, and save favourites.
const result=document.getElementById("result");
const quotes=[{line:"It always seems impossible until it is done.",author:"Nelson Mandela"},{line:"Well done is better than well said.",author:"Benjamin Franklin"},{line:"Great things are done by a series of small things brought together.",author:"Vincent van Gogh"},{line:"The secret of getting ahead is getting started.",author:"Mark Twain"},{line:"Knowing yourself is the beginning of all wisdom.",author:"Aristotle"}];
let current=0;let favourites=JSON.parse(localStorage.getItem("margins-favourites")||"[]");
// showQuote: handles one focused part of the application.
const showQuote=()=>{result.innerHTML="“"+quotes[current].line+"”<p>— "+quotes[current].author+"</p>";};
// nextQuote: handles one focused part of the application.
const nextQuote=()=>{current=current+1;if(current>=quotes.length){current=0;}showQuote();};
// previousQuote: handles one focused part of the application.
const previousQuote=()=>{current=current-1;if(current<0){current=quotes.length-1;}showQuote();};
// saveQuote: handles one focused part of the application.
const saveQuote=()=>{favourites.push(quotes[current]);localStorage.setItem("margins-favourites",JSON.stringify(favourites));result.innerHTML+="<p>Saved to favourites.</p>";};
// showFavourites: handles one focused part of the application.
const showFavourites=()=>{if(favourites.length===0){result.innerHTML="No saved quotes yet.";return;}let output="";for(let i=0;i<favourites.length;i++){output+="“"+favourites[i].line+"” — "+favourites[i].author+"<br><br>";}result.innerHTML=output;};
document.getElementById("controls").innerHTML='<button onclick="previousQuote()">Previous</button><button onclick="nextQuote()">Next quote</button><button onclick="saveQuote()">Save favourite</button><button onclick="showFavourites()">Favourites</button>';
showQuote();