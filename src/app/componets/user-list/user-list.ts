import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MasterService } from '../../services/master-service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-user-list',
  imports: [AsyncPipe],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList {
  userList$: Observable<any[]> = new Observable<any[]>();
  masterService = inject(MasterService);

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userList$ = this.masterService.getAllUsers();
  }

  removeUser(id: any) {
    const isDelete = confirm('Are you sure want to delete this record');
    if (isDelete) {
      this.masterService.deleteUser(id).subscribe(() => {
        alert('User deleted');
        this.loadUsers();
      });
    }
  }

  viewUser(id: any) {
    this.masterService.navigateByParam('user-profile/', id);
  }

  onEdit(id: any) {
    this.masterService.navigateByParam('add-user/', id);
  }
}
