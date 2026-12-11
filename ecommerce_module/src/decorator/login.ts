function validate(target:any,propertyKey:string){
    let value:any;
    Object.defineProperty(target,propertyKey,{
        configurable:true,
        enumerable:true,

        get:function(){
            console.log(value);
            
            return value;
        },
        set:function(newValue:any){
            if(propertyKey==="username"){
                if(newValue.trim()===""){
                    throw new Error("username can't be empty")
                }
            }
            else if(propertyKey==="password"){
                if(newValue.trim()===""){
                    throw new Error("password can't be empty")
                }
            }

        }
    })

    
}

export class User{
    @validate
    username:string="user@"
    @validate
    password:string="123@ "
    login(){
        console.log("login successful");
        
    }
}
 
