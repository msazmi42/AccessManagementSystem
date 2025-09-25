import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { customer } from '../models/customer.model';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  baseUrl=environment.apiUrl;
  constructor(private http:HttpClient) {

   }

   GetAll(){
    return this.http.get<customer[]>(`${this.baseUrl}Customer/GetAll`);
   }
   GetByCode(code:string){
    return this.http.get<customer>(`${this.baseUrl}Customer/Getbycode?code=${code}`);
   }

   Create(data:customer){
    return this.http.post(`${this.baseUrl}Customer/Create`,data);
   }
   UpdateCustomer(data:customer,code:string){
    return this.http.put(`${this.baseUrl}Customer/Update?code=${code}`,data);
   }
   DeleteCustomer(code:string){
    return this.http.delete(`${this.baseUrl}Customer/Remove?code=${code}`);
   }
}
