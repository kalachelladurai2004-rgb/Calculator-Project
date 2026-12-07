const display=document.getElementById("display");

function appendToDisplay(input){
    display.value+=input;

}

function calculate(){
    display.value=" ";
}

function clearDisplay(){
    display.value=eval(display.value);

}