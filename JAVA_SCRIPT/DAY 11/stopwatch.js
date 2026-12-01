let seconds = 1;
let id = null;

function display(){
    const timeElement = document.getElementById("time");
    timeElement.innerText = seconds;
    seconds +=1;
}

function startStopwatch(){
    id = setInterval(display,1000);
    document.querySelector("button").disabled = true;
    document.querySelectorAll("button")[1].disabled = false;
}

function stopStopwatch(){
    clearInterval(id);
    document.querySelector("button").disabled = false;
    document.querySelectorAll("button")[1].disabled = true;
}