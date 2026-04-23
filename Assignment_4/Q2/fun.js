function isPalindrome(n){

    let copy = n;
    let rev = 0;

    while(copy != 0){
        let rem = copy%10;
        rev = rev*10+rem;
        copy = Math.floor(copy/10);
    }
    if(rev == n){
        console.log('Palindrome')
    }
    else{
        console.log('Not Palindrome')
    }
}

isPalindrome(1111)