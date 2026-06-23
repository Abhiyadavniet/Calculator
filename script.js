const display=document.getElementById('display');

function appendToDisplay(input){
    display.value+=input;
}

function Calculate(){
    try{
        display.value=eval(display.value);
    }
    catch(errors){
        display.value="Error";
    }

}
function EnterKeydown(event){
    if('0123456789+-*/.'.includes(event.key)){
        appendToDisplay(event.key);
    }
    else if(event.key==='Enter'){
        Calculate();
    }
    else if(event.key==='Backspace'){
        display.value=display.value.slice(0,-1);
    }
}

function ClearDisplay(){
    display.value='';
}