import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { registerconfirm, userregister } from '../../models/user.model';
import { MaterialModule } from '../../material.module';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, MaterialModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  _registerForm: FormGroup;
  _response:any;

  constructor(private builder: FormBuilder,private service:UserService,
    private toastr:ToastrService,
    private route:Router
  ) { 
    this._registerForm=this.builder.group({
    userName:this.builder.control('',[Validators.required,Validators.minLength(5)]),
    name:this.builder.control('',Validators.required),
    email:this.builder.control('',Validators.required),
    phone:this.builder.control('',Validators.required),
    password:this.builder.control('',Validators.required),
    confirmpassword:this.builder.control('',Validators.required)
  })
  }

  proceedregister(){
    if(this._registerForm.valid){
      let obj:userregister={
        userName:this._registerForm.value.userName as string,
        name:this._registerForm.value.name as string,
        email:this._registerForm.value.email as string,
        phone:this._registerForm.value.phone as string,
        password:this._registerForm.value.password as string
      }

      this.service.UserRegistration(obj).subscribe({
        next:(res)=>{
          this._response=res;
          this.toastr.success('Validate & complete the registration','Registration');
          this.route.navigate(['/confirmotp']);
          let objemit:registerconfirm={
            userid: this._response.message,
            username: obj.userName,
            otptext: ''
          }
          this.service.getUserData(objemit);
          console.log(res); 
        },
        error:(err)=>{
          this.toastr.error('Failed due to : '+this._response.message,'Registration failed')
        }
      })
    }

  }

  

}
