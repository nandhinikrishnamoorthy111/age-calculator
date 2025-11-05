function till(){
  document.getElementById("compareDate").value=new Date().toISOString().split("T")[0];
}

function calculateAge(){
  let dob=document.getElementById("dob").value
let cmpDate=document.getElementById("compareDate").value
if(!dob || !cmpDate){
  document.getElementById("result").innerHTML="Please select both dates.";
return 
}

let start= new Date(dob);
let end=new Date(cmpDate);
let today=new Date();
if(end>today){
   document.getElementById("result").innerHTML="Select the valid date";
   return;
}
if(end<start){
  document.getElementById("result").innerHTML="Compare date must be after DOB.";
  return;
}
let years=end.getFullYear()-start.getFullYear();
let months=end.getMonth()-start.getMonth()
let days=end.getDate()-start.getDate()
if(days<0){
  months--;
  days+=new Date(end.getFullYear(), end.getMonth(), 0).getDate();
}
if (months<0){
  years--;
  months+=12;
}
//Calculate other units
let diffMs=end-start;
let diffDays=Math.floor(diffMs/(1000*60*60*24))
let diffWeeks=Math.floor(diffDays/7);
let diffHours=Math.floor(diffMs/(1000*60*60))
let diffMinutes=Math.floor(diffMs/(1000*60))
let diffSeconds=Math.floor(diffMs/1000)
document.getElementById("result").innerHTML=`<b>${years} years${months} months ${days} days</b><br><br>
✔️${years} years ${months} months ${days} days<br>
✔️${diffWeeks} weeks ${diffDays % 7} days <br>
✔️${diffHours.toLocaleString()} hours<br>
✔️${diffMinutes.toLocaleString()} minutes<br>
✔️${diffSeconds.toLocaleString()} seconds`;}
//temperature conversion
function convertTemperature(){
let value=parseFloat(document.getElementById("tempValue").value);
let from=document.getElementById("fromUnit").value
let to=document.getElementById("toUnit").value
if(isNaN(value)){
  document.getElementById("tempResult").innerHTML="Enter temperature value."
  return
}
let result
//conversion
//any to celcius
switch(from){
  case "C": result=value;break;
  case "F": result =(value-32)*5/9;
  break;
  case "K":result=value-273.15;
  break;
}
//celcius to any
switch(to){
  case "C": result=result;
  break;
  case "F": result=(result*9/5)+32;
  break;
  case "K":result=result+273.15;
  break;
}
document.getElementById("tempResult").innerHTML=`<b>Converted result: ${result.toFixed(2)} ${to}</b>`


}