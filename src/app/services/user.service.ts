import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { loginres, menu, menupermission, menus, registerconfirm, resetpassword, roles, updatePassword, updaterole, updatestatus, usercred, userregister, users } from '../models/user.model';
import { environment } from '../../environments/environment';
import { BehaviorSubject, flatMap, single } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http:HttpClient) { }

  baseUrl=environment.apiUrl;

  $menuList=signal<menu[]>([]);

  $username=signal('');

  UserRegistration(data:userregister){
    return this.http.post(`${this.baseUrl}User/userregisteration`,data)
  }

  ConfirmRegistration(data:registerconfirm){
    return this.http.post(`${this.baseUrl}User/confirmregisteration`,data);
  }

  private userData=new BehaviorSubject<registerconfirm | null>(null);
  $userObj=this.userData.asObservable();

  getUserData(registerC:registerconfirm){
    this.userData.next(registerC);
  }

  proceedLogin(data:usercred){
    return this.http.post<loginres>(`${this.baseUrl}Authorize/GenerateToken`,data)
  }

  Loadmenubyrole(userrole:string){
    return this.http.get<menu[]>(`${this.baseUrl}UserRole/GetAllMenusbyrole?userrole=${userrole}`)
  }

  ResetPassword(data:resetpassword){
    return this.http.post(`${this.baseUrl}User/resetpassword`,data);
  }

  ForgetPassword(username:string){
    return this.http.get(`${this.baseUrl}User/forgetpassword?username=${username}`)
  }

  UpdatePassword(data:updatePassword){
    return this.http.post(`${this.baseUrl}User/updatepassword`,data);
  }

  GetMenuPermission(role:string,menuname:string){
    return this.http.get<menupermission>(`${this.baseUrl}UserRole/GetMenupermissionbyrole?userrole=${role}&menucode=${menuname}`)
  }

  GetAllUsers(){
    return this.http.get<users[]>(`${this.baseUrl}User/GetAll`);
  }
  GetUserbycode(code:string){
    return this.http.get<users>(`${this.baseUrl}User/Getbycode?code=${code}`)
  }

  GetAllroles(){
    return this.http.get<roles[]>(`${this.baseUrl}UserRole/GetAllRoles`)
  }

  Updaterole(data:updaterole){
    return this.http.post(`${this.baseUrl}User/updaterole`,data);
  }
  Updatestatus(data:updatestatus){
    return this.http.post(`${this.baseUrl}User/updatestatus`,data);
  }

  GetAllMenus(){
    return this.http.get<menus[]>(`${this.baseUrl}UserRole/GetAllMenus`)
  }

  AssignRolePermission(data:menupermission[]){
    return this.http.post(`${this.baseUrl}UserRole/assignrolepermission`,data)
  }
}
