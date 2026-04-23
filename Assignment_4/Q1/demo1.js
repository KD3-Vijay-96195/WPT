function arithmeticExecuter(n1,n2,operator){
    
    switch(operator){
        case '+':
            let res = n1+n2;
            console.log('result - '+res)
            break;
        case '-':
            let res2 = n1-n2;
            console.log('result - '+res2)
            break;
        case '*':
            let res3 = n1*n2;
            console.log('result - '+res3)
            break;
        case '/':
            let res4 = n1/n2;
            console.log('result - '+res4)
            break;

    }
}

arithmeticExecuter(10,20,'+')
arithmeticExecuter(10,20,'-')
arithmeticExecuter(10,20,'*')
arithmeticExecuter(10,20,'/')