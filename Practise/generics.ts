function addition<T,Q,R>(a:T,b:Q,c:R):any{
    return {
        aValue:a,
        bValue:b,
        cValue:c
    }
}
console.log(addition<number,string,string>(10,"ravi","ravi@123"))
console.log(addition<boolean,null,undefined>(false,null,undefined)
);
 