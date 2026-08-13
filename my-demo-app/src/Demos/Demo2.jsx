export default function Demo2(){
    
const Playername = "Ms Dhoni";
const Totalscore = 250;
const Teams     = "India,Pakistan";
const Oppositescore = 110;
const Stadium    ="chennai";
const Win  ="India"
  

return (
 <>
 <h1>Who will win                           :{Win}</h1>
 <h1>What is the india total score          :{Totalscore}</h1>
 <h1>What is the balance run to defeat india:{Totalscore-Oppositescore}</h1>
 <h1>Stadium name in bold                   :{Stadium.toUpperCase()}</h1>
 <h1>Whose is the player of the match       :{Playername}</h1> 
 </>
)
}