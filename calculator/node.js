const display= document.getElementById("display")

function appendToDisplay(value)
{
    display.value += value
}

function clearDisplay()
{
    display.value=""
}
function calculate(){
    if (display.value==="")
    {
        alert("Enter a Number")
    }
    let result= eval(display.value)
    display.value=result

}

