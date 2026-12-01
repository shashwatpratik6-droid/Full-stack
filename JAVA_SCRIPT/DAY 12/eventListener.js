function handleInput(ev){
    console.log(ev.target.value)
    if (ev.metakey==true && ev.key=="v"){
        alert("Not allowed")
    }
}