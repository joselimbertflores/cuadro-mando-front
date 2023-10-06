import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CollectionService } from '../../services/collection.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {

  FormData: FormGroup = this.fb.group({
    ACTIVIDADES: [0, Validators.required],
    INMUEBLES: [0, Validators.required],
    TASAS: [0, Validators.required],
    VEHICULOS: [0, Validators.required],
    date: [new Date(), Validators.required]
  });

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private earningService: CollectionService,
    public dialogRef: MatDialogRef<RegisterComponent>
  ) { }
  save() {
    this.earningService.addEarning(this.FormData.value).subscribe(earning => {
      this.dialogRef.close(earning)
    })
  }
}


