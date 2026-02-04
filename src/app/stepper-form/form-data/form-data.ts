import { Component, inject } from '@angular/core';
import { StepperFormService } from '../../services/stepper-form-service';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';

@Component({
  selector: 'app-form-data',
  imports: [],
  templateUrl: './form-data.html',
  styleUrl: './form-data.scss',
})
export class FormData {
  userList: any[] = [];
  private stepperFormSrv = inject(StepperFormService);
  dialog = inject(MatDialog);
  currentUser: any;

  openProfileDialog(id: any) {
    this.stepperFormSrv.getUserById(id).subscribe((res: any) => {
      this.dialog.open(ProfileDialog, {
        data: res,
      });
    });
  }

  openDeleteDialog(id: any) {
    const dialogRef = this.dialog.open(DeleteDialog, {
      data: id,
    });

    dialogRef.afterClosed().subscribe((isDeleted: boolean) => {
      if (isDeleted) {
        this.getUsers();
      }
    });
  }

  ngOnInit() {
    this.getUsers();
  }

  editUser(id: any) {
    this.stepperFormSrv.navigateByUrl(`stepper-form/${id}`);
  }

  getUsers() {
    this.stepperFormSrv.getUsers().subscribe((res: any) => {
      this.userList = res;
    });
  }
}

@Component({
  selector: 'app-profile-dialog',
  templateUrl: 'profile-dialog.html',
  imports: [MatDialogTitle, MatDialogContent],
})
export class ProfileDialog {
  data = inject(MAT_DIALOG_DATA);
}

@Component({
  selector: 'app-delete-dialog',
  templateUrl: 'delete-dilog.html',
  imports: [MatDialogTitle, MatDialogContent],
})
export class DeleteDialog {
  private stepperFormSrv = inject(StepperFormService);
  private dialogRef = inject(MatDialogRef<DeleteDialog>);
  userId = inject(MAT_DIALOG_DATA);

  cancel() {
    this.dialogRef.close(false);
  }

  deleteUser() {
    this.stepperFormSrv.deleteUser(this.userId).subscribe(() => {
      this.dialogRef.close(true);
    });
  }
}
