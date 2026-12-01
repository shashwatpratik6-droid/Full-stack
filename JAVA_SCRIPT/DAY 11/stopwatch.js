let seconds = 1;
function display(){
    const timeElement = document.getElementById("time");
    timeElement.innerText = seconds;
    seconds +=1;
}

function startStopwatch(){
    setInterval(display,1000);
}