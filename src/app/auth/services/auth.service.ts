import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from 'src/environments/environment';

const baseUrl = environment.baseUrl;
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  menu: any[] = [];
  roles: string[] = [];
  constructor(private http: HttpClient) {}
  login(form: { login: string; password: string }) {
    return this.http
      .post<{ token: string; resources: string[] }>(`${baseUrl}/auth`, form)
      .pipe(
        map((resp) => {
          localStorage.setItem('token', resp.token);
          this.roles = resp.resources;
          console.log(resp);
          return resp;
        })
      );
  }
  checkAuthStatus(): Observable<boolean> {
    return this.http
      .get<{
        token: string;
        resources: string[];
        menu: any[];
      }>(`${baseUrl}/auth`)
      .pipe(
        map((resp) => {
          this.menu = resp.menu;
          this.roles = resp.resources;
          localStorage.setItem('token', resp.token);
          return true;
        }),
        catchError((err) => {
          return of(false);
        })
      );
  }
}
