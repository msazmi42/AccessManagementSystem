import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../services/user.service';
import { menu, menupermission, menus, roles } from '../../models/user.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-userrole',
  imports: [MaterialModule, ReactiveFormsModule, CommonModule],
  templateUrl: './userrole.component.html',
  styleUrl: './userrole.component.css'
})
export class UserroleComponent implements OnInit {

  roleList!: roles[];
  menuList!: menus[];
  roleForm!: FormGroup
  accessarray!: FormArray<any>;
  useraccess!: menupermission
  response:any;

  constructor(private fb: FormBuilder, private toastr: ToastrService, private userservice: UserService) {

    this.roleForm = this.fb.group({
      userrole: ['', Validators.required],
      access: this.fb.array([])
    })
  }

  ngOnInit(): void {
    this.loadRoles();
    this.loadMenus('');
  }



  loadRoles() {
    this.userservice.GetAllroles().subscribe((res: any) => {
      this.roleList = res;
    })
  }

  loadMenus(userrole: string) {
    this.accessarray = this.roleForm.get('access') as FormArray
    this.accessarray.clear();
    this.userservice.GetAllMenus().subscribe((res) => {
      this.menuList = res

      if (this.menuList.length > 0) {
        this.menuList.map((o: menus) => {
          if (userrole != '') {
            this.userservice.GetMenuPermission(userrole, o.code).subscribe(res => {
              this.useraccess = res
              this.Addnewrow(o,this.useraccess,userrole);
            })
          }else{
            this.Addnewrow(o,{
              code: '',
              name: '',
              haveview: false,
              haveadd: false,
              haveedit: false,
              havedelete: false,
              userrole: '',
              menucode: ''
            },'');
          }
          
        })
      }
    })
  }

  Generatemenurow(input: menus,access:menupermission,role:string) {
    return this.fb.group({
      menucode: [input.code],
      haveview: [access.haveview],
      haveadd: [access.haveadd],
      haveedit: [access.haveedit],
      havedelete: [access.havedelete],
      userrole:[role]
    })
  }

  Addnewrow(input: menus,access:menupermission,role:string) {
    this.accessarray.push(this.Generatemenurow(input,access,role))
  }

  get getrows() {
    return this.roleForm.get('access') as FormArray
  }

  Saveroles() {
    if(this.roleForm.valid){
      let formarry=this.roleForm.value.access as menupermission[];
      this.userservice.AssignRolePermission(formarry).subscribe(res=>{
        this.response=res;
        if(this.response.result=='pass'){
          this.toastr.success('Permission assigned successfully','Saved')
        }else{
          this.toastr.error('Failed due to : '+this.response.message,'Menu access assignment')
        }
      })
    }
  }

  rolechane(event: any) {
    let selectedRole = event.value;
    this.loadMenus(selectedRole);

  }

}
