import { Component, OnInit, ViewChild, viewChild } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { customer } from '../../models/customer.model';
import { CustomerService } from '../../services/customer.service';
import { MatTableDataSource } from '@angular/material/table';
import { menupermission, userregister } from '../../models/user.model';
import { UserService } from '../../services/user.service';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router, RouterLink } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'app-customer',
  imports: [MaterialModule, FormsModule, RouterLink],
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css'
})
export class CustomerComponent implements OnInit {

  customerList!:customer[];

  displayedColumns:string[]=["code","name","email","phone","creditlimit","isActive","statusname","action"]
  datasource:any;
  permission:menupermission={
    code: '',
    name: '',
    haveview: false,
    haveadd: false,
    haveedit: false,
    havedelete: false,
    userrole: '',
    menucode: ''
  }
  @ViewChild(MatPaginator) paginator!:MatPaginator;
  @ViewChild(MatSort) sort!:MatSort;


  constructor(private service:CustomerService,
    private userservice:UserService,
    private toastr:ToastrService,
    private router:Router
  ){
    this.SetAccess();
  }

  ngOnInit(): void {
      this.Loadcustomer();
      
  }

  Loadcustomer(){
    this.service.GetAll().subscribe(res=>{
      this.customerList=res;
      this.datasource=new MatTableDataSource<customer>(this.customerList);
      this.datasource.paginator=this.paginator;
      this.datasource.sort=this.sort;
    })
  }
  SetAccess(){
    let role=localStorage.getItem('userrole') as string
    this.userservice.GetMenuPermission(role,'customer').subscribe(res=>{
      this.permission=res;
    })
  }
  editfunction(code:string){
    if(this.permission.haveedit){
       this.router.navigate(['/customer/edit',code]);
    }else{
      this.toastr.warning("You don't have permission to edit it")
    }
  }
  deletefunction(code:string){
    if(this.permission.havedelete){
      if(confirm("Are you sure to delete it?")){
        this.service.DeleteCustomer(code).subscribe((res:any)=>{
          if(res.result==='pass'){
            this.toastr.success("Customer Deleted Successfully","Success");
            this.Loadcustomer();
          }else{
            this.toastr.error(res.message,"Error");
          }
        })  
    }
  }else{
      this.toastr.warning("You don't have permission to delete it");
    }

  }
  

}
