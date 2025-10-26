export interface registerResponseData{
    firstName:string,
    lastName:string,
    email:string,
}

export interface loginResponseData{
    userId:string;
    password:string
}
export class serviceResponse<T>{
    status:number
    success:Boolean
    data:T
    message:string

    constructor(status:number,success:Boolean,data:T,message:string){
        this.status=status
        this.success=success;
        this.data=data;
        this.message=message
    }
}
