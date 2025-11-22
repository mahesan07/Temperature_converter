function convoctof(celcius){
    var faren=(celcius*(9/5)) + 32;
    return faren;
}
function convoftoc(faren){
    // (0°F − 32) × 5/9
    var cel=(faren-32) * (5/9);
    return cel;
}
function clickbutton(){
    var tem=document.getElementById("temp").value;
    tem=Number(tem);
    if(tem==" "){
        display.textContent="Enter a Temperature to convert.";
    }
    else if(button1.checked){
        var ans=convoctof(tem).toFixed(2);
        display.textContent=ans+"°F";
    }else if(button2.checked){
        var ans=convoftoc(tem).toFixed(2);
        display.textContent=ans+"°C";
    }else{
        display.textContent="Select A Option To Convert";
    }
}
var display=document.getElementById("display");
var button1=document.getElementById("ctof");
var button2=document.getElementById("ftoc");
document.getElementById("sub").onclick=clickbutton;
