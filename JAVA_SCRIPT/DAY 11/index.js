// console.log("hello")
// function helloWorld(){
//     console.log("Hello 2")
// }
// console.log("Hello 1")
// setTimeout(helloWorld,5000);
// console.log("Hello 3")

function add(a,b){
    const ans = a+b;
    return ans;
}

function calculate(a,b,xyz){
    const res = xyz(a,b);
    console.log(res);
}

const m = 10;
const n = 20;

const g = function (){
    calculate(m,n,add)
}
const h = function (){
    console.log("End")
}


setTimeout(g,3000)
setTimeout(h,1000)

