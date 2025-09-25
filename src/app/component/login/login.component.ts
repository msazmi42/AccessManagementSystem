import { MaterialModule } from '../../material.module';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { ToastrService } from 'ngx-toastr';
import { loginres, usercred } from '../../models/user.model';

@Component({
  selector: 'app-login',
  imports: [MaterialModule,ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  loginForm!:FormGroup;
  loginRes!:loginres;

  constructor(private builder: FormBuilder,

    private service: UserService,
    private toastr: ToastrService,
    private rout: Router) 
    {
    this.loginForm=this.builder.group({
    username: ['',[Validators.required]],
    password:['',Validators.required]})
   }

   ngOnInit(): void {
       localStorage.clear();
       this.service.$menuList.set([]);
   }



  loginProceed(){
    if(this.loginForm.valid){
      let obj:usercred={
      username:this.loginForm.value.username as string,
      password:this.loginForm.value.password as string
    }
    this.service.proceedLogin(obj).subscribe({
      next:(res)=>{
        this.loginRes=res;
        localStorage.setItem('token',this.loginRes.token)
        localStorage.setItem('username',obj.username);
        localStorage.setItem('userrole',this.loginRes.userRole)
        this.service.Loadmenubyrole(this.loginRes.userRole).subscribe({
          next:(res)=>{
            this.service.$menuList.set(res);
          }
          
        })
        this.toastr.success('User logged in successful')
        this.rout.navigate(['/']);
      },
      error:(err)=>{
        this.toastr.error('Something went wrong',err);
      }
    })
    }
    
  }
  




}
