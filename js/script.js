function add(){
    let a=parseFloat(document.getElementById("number1").value);
    let b=parseFloat(document.getElementById("number2").value);
    document.getElementById("result").innerText="Result: "+(a+b);
}
function subtract(){
    let a=parseFloat(document.getElementById("number1").value);
    let b=parseFloat(document.getElementById("number2").value);
    document.getElementById("result").innerText="Result: "+(a-b);
}
function multiply(){
    let a=parseFloat(document.getElementById("number1").value);
    let b=parseFloat(document.getElementById("number2").value);
    document.getElementById("result").innerText="Result: "+(a*b);
}
function divide(){
    let a=parseFloat(document.getElementById("number1").value);
    let b=parseFloat(document.getElementById("number2").value);
    if(b===0){
        document.getElementById("result").innerText="Result: Cannot divide by zero";
    }else{
        document.getElementById("result").innerText="Result: "+(a/b);
    }
}
function square(){
    let x=parseFloat(document.getElementById("singleNumber").value);
    document.getElementById("result").innerText="Result: "+(x*x);
}
function cube(){
    let x=parseFloat(document.getElementById("singleNumber").value);
    document.getElementById("result").innerText="Result: "+(x*x*x);
}
