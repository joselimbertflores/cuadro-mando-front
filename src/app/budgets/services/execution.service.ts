import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import { Execution, GroupedExecution, departmentExecution } from '../interfaces/execution.model';
import { map } from 'rxjs';
import { ExecutionDto } from '../dtos/execution.dto';
import { detailDepartment } from '../interfaces/execution/deparments.interface';

const baseUrl = environment.baseUrl
@Injectable({
  providedIn: 'root'
})
export class ExecutionService {

  constructor(private http: HttpClient) { }

  add(execution: ExecutionDto) {
    return this.http.post<Execution>(`${baseUrl}/execution`, execution)
  }

  getRecordsExecution() {
    return this.http.get<Execution[]>(`${baseUrl}/execution`)
  }

  getByDate(date: Date) {
    return this.http.get<GroupedExecution>(`${baseUrl}/execution/${date.getTime()}`).pipe(
      map(resp => {
        return resp
      }))
  }

  getExecutionByDepartments(date: Date) {
    return this.http.get<departmentExecution[]>(`${baseUrl}/execution/departments/${date.toISOString()}`).pipe(
      map(resp => {
        return resp
      }))
  }

  getDetailsExecutionDepartment(date: Date, departmentInitials: string) {
    return this.http.get<detailDepartment[]>(`${baseUrl}/execution/departments/${departmentInitials}/${date.toISOString()}`).pipe(
      map(resp => {
        return resp[0]
      }))
  }
}
