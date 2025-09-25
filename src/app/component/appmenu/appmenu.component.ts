import { Component, DoCheck, effect, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { Router, RouterOutlet } from '@angular/router';
import { menu } from '../../models/user.model';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from '../../material.module';
import { RouterLink } from '@angular/router';
import { CommonModule, LOCATION_INITIALIZED } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-appmenu',
  imports: [MaterialModule, RouterOutlet, RouterLink,CommonModule],
  templateUrl: './appmenu.component.html',
  styleUrl: './appmenu.component.css'
})
export class AppmenuComponent implements OnInit,DoCheck{

  constructor(private service:UserService,private router:Router,private toastr:ToastrService){

    effect(()=>{
      this.menuList=this.service.$menuList();
    })
  }

  menuList!:menu[];
  loginUser='';
  showMenu=false;

  ngOnInit(): void {

    let userrole=localStorage.getItem('userrole') as string
    this.service.Loadmenubyrole(userrole).subscribe({
      next:(res)=>{
        this.menuList=res;
        this.toastr.success('Menu list fetched');
      },
      error:err=>{
        this.toastr.error("Couldn't fetched menu");
      }
    })

  }
  ngDoCheck(): void {
      this.loginUser=localStorage.getItem('username') as string
      this.SetAccess();
  }
  logout(){
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role')
    
  }

  SetAccess(){
    let userrole=localStorage.getItem('userrole');
    let currenturl=this.router.url;

    if(currenturl==='/login' || currenturl==='/register' || currenturl==='/resetpassword' || currenturl==='/forgetpassword'){
      this.showMenu=false
    }
    else{
      this.showMenu=true;
    }
  }

}
