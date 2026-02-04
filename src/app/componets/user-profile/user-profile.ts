import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MasterService } from '../../services/master-service';

@Component({
  selector: 'app-user-profile',
  imports: [],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.scss',
})
export class UserProfile {
  userData: any[] = [];
  masterService = inject(MasterService);

  constructor(private router: ActivatedRoute) {
    let currentId;
    this.router.params.subscribe((res) => {
      currentId = res['id'];
    });

    if (currentId) {
      this.getUserDetails(currentId);
    }
  }

  onOnInit() {
    // console.log(this.userData$);
  }

  getUserDetails(id: any) {
    this.masterService.getAllUserById(id).subscribe((res) => {
      this.userData = [res];
      console.log(this.userData);
    });
  }
}
