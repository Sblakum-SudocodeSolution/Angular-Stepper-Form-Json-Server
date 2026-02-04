import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class StepperFormService {
  private router = inject(Router);
  private http = inject(HttpClient);
  API_URL = 'http://localhost:3000';

  getUsers() {
    return this.http.get(`${this.API_URL}/stepper-users`);
  }

  getUserById(id: any) {
    return this.http.get(`${this.API_URL}/stepper-users/${id}`);
  }

  addUser(formData: any) {
    return this.http.post(`${this.API_URL}/stepper-users`, formData);
  }

  updateUser(id: any, data: any) {
    return this.http.put(`${this.API_URL}/stepper-users/${id}`, data);
  }

  deleteUser(id: any) {
    return this.http.delete(`${this.API_URL}/stepper-users/${id}`);
  }

  navigateByUrl(url: string) {
    this.router.navigateByUrl(url);
  }
}
