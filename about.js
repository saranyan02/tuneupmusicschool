// let num=document.getElementById("number")
// let count=0
//  let inte=setInterval(()=>{
//    count++;
//      num.textContent=count
//    if (count==400){
//     clearInterval(inte)
//     num.textContent="400+"
// }
 
// },10)
// let num2=document.getElementById("number2")
// let count1=0
//  let inte1=setInterval(()=>{
//    count1++;
//      num2.textContent=count1
//    if (count1==100){
//     clearInterval(inte1)
//     num2.textContent="100+"
// }
 
// },40)
// let num3=document.getElementById("number3")
// let count2=0
//  let inte2=setInterval(()=>{
//    count2++;
//      num3.textContent=count2
//    if (count2==50){
//     clearInterval(inte2)
//     num3.textContent="50+"
// }
 
// },95)

function inc(elementId,ifcounter,speed,finaltext){
    
let element=document.getElementById(elementId)
let counter=0
    let inter=setInterval(()=>{
        counter++;
        element.textContent=counter;
        if (counter==ifcounter){
            clearInterval(inter)
             element.textContent=finaltext;
        }
    },speed)
}
inc("number1",400,10,"400+")
inc("number2",100,40,"100+")
inc("number3",50,95,"50+")

