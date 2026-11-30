function helper(){
    const timeElement = document.getElementById("Time");
    const oldValue = timeElement.innerText;
    const newValue = Number(oldValue)+1;
    timeElement.innerText = newValue
}
function startStopwatch(){
    setInterval(helper,1000);
}