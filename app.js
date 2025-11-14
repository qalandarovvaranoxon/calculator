function add() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let res = num1 + num2;
    document.getElementById("result").value = res;
}
function del(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let res = num1 - num2;
    document.getElementById("result").value = res;
}
function mult(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let res = num1 * num2;
    document.getElementById("result").value = res;
}
function sup(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let res = num1 / num2;
    document.getElementById("result").value = res;  
}
function power(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let res = num1 % num2;
    document.getElementById("result").value = res;  
}
function clear(){
    let nullable = " ";
    document.getElementById("num1").value = nullable;
    document.getElementById("num2").value = nullablel;
    document.getElementById("result").value = nullablel; 
}