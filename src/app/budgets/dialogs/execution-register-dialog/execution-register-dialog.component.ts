import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ExecutionService } from '../../services/execution.service';
import { ExecutionDto } from '../../dtos';

@Component({
  selector: 'app-execution-register-dialog',
  templateUrl: './execution-register-dialog.component.html',
  styleUrls: ['./execution-register-dialog.component.scss'],
})
export class ExecutionRegisterDialogComponent {
  formExecution = this._fb.group({
    ejecutado: ['', Validators.required],
    vigente: ['', Validators.required],
    date: [new Date(), Validators.required],
  });
  constructor(
    public dialogRef: MatDialogRef<ExecutionRegisterDialogComponent>,
    private _fb: FormBuilder,
    private executionService: ExecutionService
  ) {}

  save() {
    const execution = ExecutionDto.fromForm(this.formExecution.value);
    this.executionService.add(execution).subscribe((data) => {
      this.dialogRef.close(data);
    });
  }
}
