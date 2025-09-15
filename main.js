const qoutes = [
  {qoute:"Be yourself; everyone else is already taken." , author:"Oscar Wilde"},
  {qoute:"So many books, so little time." , author:"Frank Zappa"},
  {qoute:"Two things are infinite: the universe and human stupidity; and I'm not sure about the universe." , author:"Albert Einstein"},
  {qoute:"A room without books is like a body without a soul" , author:"Marcus Tullius Cicero"},
  {qoute:"Always forgive your enemies; nothing annoys them so much" , author:"Oscar Wilde"},
  {qoute:"You only live once, but if you do it right, once is enough." , author:"Mae West"},
  {qoute:"Be the change that you wish to see in the world" , author:"Mahatma Gandhi"},
  {qoute:"In three words I can sum up everything I've learned about life: it goes on." , author:"Robert Frost"},
  {qoute:"If you tell the truth, you don't have to remember anything" , author:"Mark Twain"},
  {qoute:"A friend is someone who knows all about you and still loves you." , author:"Elbert Hubbard"},
];

let UR_Index = -1;

function Show_Qoutes() {
    let index;
    if(index != UR_Index)
    {
        index = Math.floor(Math.random() * qoutes.length);
        document.getElementById("qoute").innerHTML = qoutes[index].qoute;
        document.getElementById("author").innerHTML = "-- " + qoutes[index].author;
    }
    
    UR_Index = index;
}
