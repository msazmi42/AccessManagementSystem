import { Component, OnInit, ViewChild } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { users } from '../../models/user.model';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { UserService } from '../../services/user.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { UpdateuserComponent } from '../updateuser/updateuser.component';
@Component({
  selector: 'app-user',
  imports: [MaterialModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent implements OnInit {

  userList!:users[];
  displayedColumns:string[]=['username','name','email','phone','isActive','statusname','role','action']
  datasource:any;

  @ViewChild(MatPaginator) paginator!:MatPaginator
  @ViewChild(MatSort) sort!:MatSort
  
  constructor(private userservice:UserService,
    private toastr:ToastrService,private router:Router,
    private dialog:MatDialog){}

  ngOnInit(): void {
      this.LoadUsers()
  }

  LoadUsers(){
    this.userservice.GetAllUsers().subscribe(item=>{
      this.userList=item
      this.datasource=new MatTableDataSource<users>(this.userList);
      this.datasource.paginator=this.paginator;
      this.datasource.sort=this.sort;
    })
  }
  updaterole(username:string){
    this.openpopup(username,'role')
  }

  updatestatus(username:string){
    this.openpopup(username,'status')
  }

  openpopup(username:string,type:string){
    this.dialog.open(UpdateuserComponent,
      {
        width:'30%',
        enterAnimationDuration:'1000ms',
        exitAnimationDuration:'1000ms',
        data:{
          username:username,
          type:type
        }

      }
    ).afterClosed().subscribe(item=>{
      this.LoadUsers()
    })
  }

}

