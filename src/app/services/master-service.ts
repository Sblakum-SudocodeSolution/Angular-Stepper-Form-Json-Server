import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class MasterService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private baseUrl = 'http://localhost:3000';

  getAllUsers() {
    return this.http.get<any[]>(`${this.baseUrl}/users`);
  }

  getAllUserById(id: any) {
    return this.http.get<any[]>(`${this.baseUrl}/users/${id}`);
  }

  addUser(user: any) {
    return this.http.post(`${this.baseUrl}/users`, user);
  }

  updateUser(id: any, payload: any) {
    return this.http.put(`${this.baseUrl}/users/${id}`, payload);
  }

  navigateByUrl(url: string) {
    this.router.navigateByUrl(url);
  }

  navigateByParam(url: string, param: string) {
    this.router.navigate([url, param]);
  }

  deleteUser(id: any) {
    return this.http.delete(`${this.baseUrl}/users/${id}`);
  }
}
