import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-forgetpassword',
  imports: [MaterialModule, FormsModule, RouterLink],
  templateUrl: './forgetpassword.component.html',
  styleUrl: './forgetpassword.component.css'
})
export class ForgetpasswordComponent implements OnInit{

  username='';
  response:any;

  constructor(private router:Router,private service:UserService,private toastr:ToastrService){  }

  ngOnInit(): void {
      
  }

  proceed(){
    this.service.ForgetPassword(this.username).subscribe({
      next:(res:any)=>{
        if(res.result=='pass'){
          this.response=res;
        this.toastr.success('OTP Sent to the registered email')
        this.router.navigate(['/updatepassword'])
        this.service.$username.set(this.username);
        }else{
          this.toastr.error(res.message);
        }
        
      }
    })
  }

}
