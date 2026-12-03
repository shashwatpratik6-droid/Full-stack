function show(ev){
    // const oldValue = ev.target.value
    // const newValue = oldValue.toUpperCase()
    // ev.target.value = newValue
    // console.log(newValue)

    if(ev.key=="h"){
    ev.target.value +="inton"}
    if(ev.key=="b"){
    ev.target.value +="enjio"}
    if(ev.key=="l"){
    ev.target.value +="echon"}
}

let x = document.getElementById("batch")
x.addEventListener("keyup",show)