let nums=[10,20,30];
nums[2]=99;
function getlastValue(array){
    return array[array.length-1];
}
console.log(getlastValue(nums));
function arraySwap(array){
    let a=array[0];
    let b=getlastValue(array);
    let c=a;
    a=b;
    array[0]=a;
    array[array.length-1]=c;
    console.log(array);
}
arraySwap([1,2,3,4,5,6]);
for(let i=0;i<=10;i+=2){
    console.log(i)
}
for(let i=5;i>=0;i--){
    console.log(i)
}
let i=0;
while(i<=10){
    console.log(i);
    i++;
}