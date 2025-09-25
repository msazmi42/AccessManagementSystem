import { Component, Inject, OnInit } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { validateHorizontalPosition } from '@angular/cdk/overlay';
import { ToastrService } from 'ngx-toastr';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { roles, updaterole, updatestatus, users } from '../../models/user.model';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-updateuser',
  imports: [MaterialModule, ReactiveFormsModule, CommonModule],
  templateUrl: './updateuser.component.html',
  styleUrl: './updateuser.component.css'
})
export class UpdateuserComponent implements OnInit {

  updateForm!: FormGroup
  dialogData: any;
  userData!: users
  roleList!: roles[];
  type = '';

  constructor(private fb: FormBuilder, private userservice: UserService,
    private toastr: ToastrService, @Inject(MAT_DIALOG_DATA) public data: any,
    private refP: MatDialogRef<UpdateuserComponent>,
    private router:Router
  ) {

    this.updateForm = this.fb.group({
      username: [{ value: '', disabled: true }],
      role: ['', Validators.required],
      status: [true, Validators.required]
    })

  }

  ngOnInit(): void {
    this.dialogData = this.data;
    this.type = this.dialogData.type;
    console.log(this.dialogData.username)
    if (this.dialogData.username !== '') {
      this.userservice.GetUserbycode(this.dialogData.username).subscribe(res => {
        this.userData = res;
        this.updateForm.patchValue(this.userData)//setValue({username:this.userData.username,role:this.userData.role,status:this.userData.isActive})
      })
    }
    this.LoadRoles();
  }

  LoadRoles() {
    this.userservice.GetAllroles().subscribe(res => {
      this.roleList = res;
    })
  }
  proceedchange() {
    if (this.updateForm.valid) {
      let obj: updaterole = {
        username: this.dialogData.username,
        role: this.updateForm.value.role
      }
      if (this.type == 'role') {
        this.userservice.Updaterole(obj).subscribe((res:any) => {
          if(res.result=='pass'){
            this.toastr.success('Role updated successfully')
            this.popupclose();
          }else{
            this.toastr.error('Role updation failed')
          }
        })
      }else{
        let obj:updatestatus={
          username:this.dialogData.username,
          status: this.updateForm.value.status
        }
        this.userservice.Updatestatus(obj).subscribe((res:any)=>{
          if(res.result=='pass'){
            this.toastr.success('Status updated successfully')
            this.popupclose();
          }
          else{
            this.toastr.error('something went wrong')
          }
        })
      }

    }
  }
  popupclose() {
    this.refP.close();
  }
}
