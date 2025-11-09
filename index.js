function isPrime(num){
    let flag=0;
    for(let i=1;i<=num;i++){
        if(num%i==0){
            flag++
        }
    }
    if(flag==2){
        return true;
    }else{
        return false;
    }
    
}
function isEvenOdd(num){
    if(num%2 ==0){
        return true
    }else{
        return false
    }
}