import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  hidePassword: boolean = true;
  FormUser: FormGroup = this._fb.group({
    login: ['', Validators.required],
    password: ['', Validators.required],
  });
  constructor(
    private _fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    this.authService.login(this.FormUser.value).subscribe((data) => {
      if (data.resources.includes('admin')) {
        this.router.navigate(['admin/users']);
      } else {
        this.router.navigate(['dashboard']);
      }
    });
  }
}
