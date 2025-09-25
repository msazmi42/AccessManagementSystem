import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { RouterLink } from '@angular/router'
import { registerconfirm } from '../../models/user.model';

@Component({
  selector: 'app-confirmotp',
  imports: [MaterialModule, FormsModule, RouterLink],
  templateUrl: './confirmotp.component.html',
  styleUrl: './confirmotp.component.css'
})
export class ConfirmotpComponent implements OnInit{
  otptext='';
  regresponse!:registerconfirm

  constructor(private toastr:ToastrService,private rout:Router,private service:UserService){

  }
  ngOnInit(): void {
      this.service.$userObj.subscribe({
        next:(res:any)=>{
          this.regresponse=res;
        }
      })
  }

  confirmOTP(){

    this.regresponse.otptext=this.otptext;
    this.service.ConfirmRegistration(this.regresponse).subscribe({
      next:res=>{
        this.toastr.success('Registration successfull');
      },
      error:err=>{
        this.toastr.error('something went wrong');

      }
    })

  }

}
