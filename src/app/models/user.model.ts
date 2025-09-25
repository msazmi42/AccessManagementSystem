export interface userregister{
    userName:string;
    name:string;
    email:string;
    phone:string;
    password:string;
}

export interface registerconfirm{
    userid:number;
    username:string;
    otptext:string;
}

export interface usercred{
    username:string,
    password:string
}
export interface loginres{
    token:string,
    refreshtoken:string,
    userRole:string
}

export interface menu{
    code:string;
    name:string;
}

export interface resetpassword{
    username:string;
    oldpassword:string;
    newpassword:string;
}

export interface updatePassword{
    username:string;
    password:string;
    otptext:string;
}

export interface menupermission{
    userrole:string;
    code: string;
    menucode:string;
    name: string;
    haveview: boolean,
    haveadd: boolean,
    haveedit: boolean,
    havedelete: boolean,
}


export interface addCustomer{
  code: string;
  name: string,
  email: string,
  phone: string,
  creditlimit: number,
  isActive: boolean,
  statusname: string
}

export interface users{
    username:string;
    name:string;
    email:string;
    phone:string;
    isActive:boolean;
    statusname:string;
    role:string;
}
export interface updaterole{
    username:string;
    role:string;
}
export interface updatestatus{
    username:string;
    status:string
}

export interface roles{
    code:string;
    name:string;
    status:boolean
}

export interface menus{
    code:string;
    name:string;
    status:boolean
}