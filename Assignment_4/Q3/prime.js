function isPrime(n){

    let sqrt = Math.floor(Math.sqrt(n));

    if(n == 2 || n == 3){
        console.log('is parime')
        return
    }
    else if(n > 2 && n%2 == 0){
         console.log('not a prime')
            return
    }
    else{
        let bool = false;
        for(let i = 1; i<=sqrt; i++){
            if(n%i == 0){
                bool = true;
            }
        }
        if(bool == true){
            console.log('is parime')
            return
        }
        else{
            console.log('not a prime')
            return
        }
    }

}

isPrime(8);