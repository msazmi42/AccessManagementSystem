import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { customer } from '../../models/customer.model';
import { ToastrService } from 'ngx-toastr';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-addcustomer',
  imports: [MaterialModule, ReactiveFormsModule, RouterLink],
  templateUrl: './addcustomer.component.html',
  styleUrl: './addcustomer.component.css'
})
export class AddcustomerComponent implements OnInit {

  response: any;
  customerForm: FormGroup;
  title: string = "Add Customer";
  activatedroute: boolean = false;

  constructor(private fb: FormBuilder, private customerService: CustomerService, private toastr: ToastrService, private router: Router, private activatedrouter: ActivatedRoute) {
    this.customerForm = this.fb.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      email: ['', Validators.required],
      phone: ['', Validators.required],
      creditlimit: ['', Validators.required],
      isActive: ['', Validators.required],
      statusname: ['', Validators.required]
    })


  }

  ngOnInit(): void {
    this.activatedroute = this.activatedrouter.snapshot.params['code'] != null;
    if (this.activatedroute) {
      this.customerService.GetByCode(this.activatedrouter.snapshot.params['code']).subscribe(res => {
        this.customerForm.patchValue(res);
      })
      this.customerForm.controls['code'].disable();
    }

  }

  proceedCustomer() {

    if (this.activatedroute) {
      this.customerForm.value.code = this.activatedrouter.snapshot.params['code'];
      this.customerService.UpdateCustomer(this.customerForm.value, this.activatedrouter.snapshot.params['code']).subscribe((res: any) => {
        if (res.result === 'pass') {
          this.toastr.success('Customer Updated Successfully', 'Success');
          this.router.navigate(['/customer']);
        } else {
          this.toastr.error(res.message, 'Error');
        }
      })
    }

    else {
      let obj: customer = {
        code: this.customerForm.value.code,
        name: this.customerForm.value.name,
        email: this.customerForm.value.email,
        phone: this.customerForm.value.phone,
        creditlimit: this.customerForm.value.creditlimit,
        isActive: this.customerForm.value.isActive,
        statusname: ''
      }
      this.customerService.Create(obj).subscribe(res => {
        this.response = res;
        if (this.response.result === 'pass') {
          this.toastr.success('Customer Added Successfully', 'Success');
          this.router.navigate(['/customer']);
        } else {
          this.toastr.error(this.response.message, 'Error');
        }

      })
    }
  }

}
