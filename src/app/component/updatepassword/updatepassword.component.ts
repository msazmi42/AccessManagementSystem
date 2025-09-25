import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { updatePassword } from '../../models/user.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-updatepassword',
  imports: [MaterialModule, ReactiveFormsModule,RouterLink],
  templateUrl: './updatepassword.component.html',
  styleUrl: './updatepassword.component.css'
})
export class UpdatepasswordComponent implements OnInit {

  currentusername = '';
  updateForm!: FormGroup;
  response:any;

  constructor(private service: UserService, private fb: FormBuilder,
    private toastr:ToastrService,
  private router:Router) {

    this.updateForm = this.fb.group({
      password: ['', Validators.required],
      otptext: ['', Validators.required]
    })
  }

  ngOnInit(): void {
    this.currentusername = this.service.$username();
  }

  updatePassword(){
    let obj:updatePassword={
      username:this.currentusername,
      password:this.updateForm.value.password,
      otptext:this.updateForm.value.otptext
    }
    this.service.UpdatePassword(obj).subscribe({
      next:(res:any)=>{
        if(res.result=='pass'){
          this.response=res;
        this.toastr.success('Password updated successfully..')
        this.router.navigate(['/login'])
        }else{
          this.toastr.error('failed...')
        }
        
      }
    })
  }





}
