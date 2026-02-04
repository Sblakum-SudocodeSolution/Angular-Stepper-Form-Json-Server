import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
} from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { Step1 } from '../step-1/step-1';
import { Step2 } from '../step-2/step-2';
import { Step3 } from '../step-3/step-3';
import { StepperFormService } from '../../services/stepper-form-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-stepper-form',
  imports: [
    MatButtonModule,
    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    Step1,
    Step2,
    Step3,
  ],
  templateUrl: './stepper-form.html',
  styleUrl: './stepper-form.scss',
})
export class StepperForm {
  stepperForm: FormGroup = new FormGroup({});
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);

  editMode = false;
  userId!: number;

  private stepperFormSrv = inject(StepperFormService);

  ngOnInit() {
    this.createForm();

    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.editMode = true;
        this.userId = +id;
        this.loadUser(this.userId);
      }
    });
  }

  loadUser(id: number) {
    this.stepperFormSrv.getUserById(id).subscribe((res: any) => {
      this.stepperForm.patchValue({
        step1: {
          firstName: res.firstName,
          lastName: res.lastName,
        },
        step2: {
          mobileNumber: res.mobileNumber,
          email: res.email,
          document : res.document
        },
        step3: {
          weight: res.weight,
          height: res.height,
        },
      });
    });
  }

  createForm() {
    this.stepperForm = this.fb.group({
      step1: this.fb.group({
        firstName: ['', Validators.required],
        lastName: ['', Validators.required],
      }),
      step2: this.fb.group({
        mobileNumber: ['', Validators.required],
        email: ['', Validators.required],
        document: [null, Validators.required],
      }),
      step3: this.fb.group({
        weight: ['', Validators.required],
        height: ['', Validators.required],
      }),
    });
  }

  get step1Controls() {
    return this.stepperForm.get('step1') as FormGroup;
  }

  get step2Controls() {
    return this.stepperForm.get('step2') as FormGroup;
  }

  get step3Controls() {
    return this.stepperForm.get('step3') as FormGroup;
  }

  onSubmit() {
    const value = this.stepperForm.getRawValue();
    debugger;
    console.log(value);

    let formData = {
      ...value.step1,
      ...value.step2,
      ...value.step3,
    };

    if (this.editMode) {
      this.stepperFormSrv.updateUser(this.userId, formData).subscribe(() => {
        alert('Data Updated');
        this.stepperFormSrv.navigateByUrl('form-data');
      });
    } else {
      this.stepperFormSrv.addUser(formData).subscribe(() => {
        alert('Data Added');
        this.stepperFormSrv.navigateByUrl('form-data');
      });
    }
    this.stepperForm.reset();
  }
}
