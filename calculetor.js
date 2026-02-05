let display=document.getElementById("val");
function append(value){
    display.innerText += value;
}
function clearData(){
    display.innerText = "";
}
function delete_last(){
    display.innerText = display.innerText.slice(0, -1)
}
function calculate(){
    try{
        display.innerText = eval(display.innerText);
    } catch {
        display.innerText = "Error"
    }
}