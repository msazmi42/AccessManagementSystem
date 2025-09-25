import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { resetpassword } from '../../models/user.model';
import { MaterialModule } from '../../material.module';

@Component({
  selector: 'app-resetpassword',
  imports: [MaterialModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './resetpassword.component.html',
  styleUrl: './resetpassword.component.css'
})
export class ResetpasswordComponent implements OnInit{

  resetForm!:FormGroup;
  constructor(private fb:FormBuilder,private service:UserService,
    private router:Router,private toastr:ToastrService
  ){ 

    this.resetForm=this.fb.group({
      username:['',[Validators.required]],
      oldpassword:['',[Validators.required]],
      newpassword:['',Validators.required]
    })
  }

  proceedChangePassword(){
    if(this.resetForm.valid){
      let obj:resetpassword={
        username:localStorage.getItem('username') as string,
        oldpassword:this.resetForm.value.oldpassword,
        newpassword:this.resetForm.value.newpassword
      }

      this.service.ResetPassword(obj).subscribe({
        next:(res)=>{
          this.toastr.success('Password changed successfully');
          this.router.navigate(['/login']);
        },
        error:(err)=>{
          this.toastr.error('Password change failed');
        }

      })
    }
  }


  ngOnInit(): void {
      
  }


}
