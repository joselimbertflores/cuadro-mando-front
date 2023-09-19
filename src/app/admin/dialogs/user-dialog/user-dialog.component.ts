import { Component, Inject, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UserService } from '../../services/user.service';
import { user } from '../../interfaces/user.interface';

@Component({
  selector: 'app-user-dialog',
  templateUrl: './user-dialog.component.html',
  styleUrls: ['./user-dialog.component.scss'],
})
export class UserDialogComponent implements OnInit {
  FormUser: FormGroup;
  hidePassword = true;
  roles = [
    { name: 'Registro recaudacion', value: 'add-collection', selected: false },
    { name: 'Registro ejecucion', value: 'add-execution', selected: false },
    { name: 'Reportes recaudacion', value: 'view-collection', selected: false },
    { name: 'Reportes ejecucion', value: 'view-execution', selected: false },
    { name: 'Administrador', value: 'admin', selected: false },
  ];
  selectedRoles: string[] = [];
  constructor(
    private _fb: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: user,
    private userService: UserService,
    public dialogRef: MatDialogRef<UserDialogComponent>
  ) {}
  ngOnInit(): void {
    if (this.data) {
      this.FormUser = this._fb.group({
        login: [this.data.login, Validators.required],
        fullname: [this.data.fullname, Validators.required],
        password: [''],
      });
      this.selectedRoles = this.data.role;
      this.roles.map((item) => {
        item.selected = this.selectedRoles.includes(item.value);
        return item;
      });
    } else {
      this.FormUser = this._fb.group({
        login: ['', Validators.required],
        password: ['', Validators.required],
        fullname: ['', Validators.required],
      });
    }
  }

  save() {
    if (this.data) {
      const user = this.FormUser.value;
      if (user.password === '') delete user.password;
      this.userService
        .update(this.data._id, { ...user, role: this.selectedRoles })
        .subscribe((resp) => this.dialogRef.close(resp));
    } else {
      const user = this.FormUser.value;
      this.userService
        .create({ ...user, role: this.selectedRoles })
        .subscribe((resp) => this.dialogRef.close(resp));
    }
  }
  generateCredentials() {
    if (!this.data) {
      const fullname: string = this.FormUser.get('fullname')?.value;
      const login = `${fullname.split(' ')[0]}${new Date().getFullYear()}GEST`;
      this.FormUser.get('login')?.setValue(login);
      this.FormUser.get('password')?.setValue(login);
    }
  }

  onCheckboxChange(e: MatCheckboxChange) {
    if (e.checked) {
      this.selectedRoles.push(e.source.value);
    } else {
      this.selectedRoles = this.selectedRoles.filter(
        (item) => item !== e.source.value
      );
    }
  }
}
