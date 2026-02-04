import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MasterService } from '../../services/master-service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

interface IUser {
  id: string;
  name: string;
  email: string;
}

@Component({
  selector: 'app-add-user',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-user.html',
  styleUrl: './add-user.scss',
})
export class AddUser {
  userForm!: FormGroup;
  currentId: any;
  user: IUser | undefined;
  isEdit: boolean = false;
  imagePreview: string | null = null;

  private fb = inject(FormBuilder);
  masterService = inject(MasterService);

  constructor(private router: ActivatedRoute) {
    this.router.params.subscribe((res) => {
      if (res['id']) {
        this.currentId = res['id'];
        this.isEdit = true;
        this.getUser(this.currentId);
      }
    });
  }

  ngOnInit() {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', Validators.compose([Validators.required, Validators.email])],
      counry: ['', Validators.required],
      profilePic: [null, Validators.required],
      terms: [false, Validators.requiredTrue],
    });
  }

  getUser(id: any) {
    this.masterService.getAllUserById(id).subscribe((res: any) => {
      this.userForm.patchValue({
        id: res.id,
        name: res.name,
        email: res.email,
        counry: res.counry,
        profilePic: res.profilePic,
        terms: res.terms,
      });
      this.imagePreview = res.profilePic;
    });
  }

  get userFormControls() {
    return this.userForm.controls;
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];

    let reader = new FileReader();

    reader.onload = () => {
      this.imagePreview = reader.result as string;

      this.userForm.patchValue({
        profilePic: this.imagePreview,
      });

      this.userForm.get('profilePic')?.markAllAsTouched();
      this.userForm.get('profilePic')?.updateValueAndValidity();
    };

    reader.readAsDataURL(file);
  }

  saveUser() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    if (this.isEdit) {
      this.masterService
        .updateUser(this.currentId, this.userForm.value)
        .subscribe(() => {
          alert('User Updated Successfully');
          this.userForm.reset();
          this.imagePreview = null;
          this.masterService.navigateByUrl('/user-list');
        });
    } else {
      this.masterService.addUser(this.userForm.value).subscribe(() => {
        alert('User Saved Successfully');
        this.userForm.reset();
        this.imagePreview = null;
        this.masterService.navigateByUrl('/user-list');
      });
    }
  }
}
