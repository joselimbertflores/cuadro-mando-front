import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { CreateUserDto } from '../dto/user.dto';
import { user } from '../interfaces/user.interface';
const baseUrl = environment.baseUrl;
@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}
  findAll() {
    const params: HttpParams = new HttpParams()
      .set('limit', 10)
      .set('offset', 0);
    return this.http.get<user[]>(`${baseUrl}/user`, { params });
  }
  create(user: CreateUserDto) {
    return this.http.post<user>(`${baseUrl}/user`, user);
  }
  update(id: string, user: Partial<CreateUserDto>) {
    return this.http.patch<user>(`${baseUrl}/user/${id}`, user);
  }
  delete(id: string) {
    return this.http.delete<user>(`${baseUrl}/user/${id}`);
  }
}
