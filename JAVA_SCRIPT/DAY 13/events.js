function show(ev){
    const oldValue = ev.target.value
    const newValue = oldValue.toUpperCase()
    ev.target.value = newValue
    console.log(newValue)
}