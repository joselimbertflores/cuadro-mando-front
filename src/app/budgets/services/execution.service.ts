import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import {
  GroupedExecution,
  departmentExecution,
} from '../interfaces/execution-group.model';
import { map } from 'rxjs';
import { detailDepartment } from '../interfaces/execution/deparments.interface';
import { ExecutionDetailDto, ExecutionDto } from '../dtos';
import { executionRecord } from '../interfaces/execution-records.interface';

const baseUrl = environment.baseUrl;
@Injectable({
  providedIn: 'root',
})
export class ExecutionService {
  constructor(private http: HttpClient) {}

  addDetail(execution: ExecutionDetailDto) {
    return this.http.post<any>(`${baseUrl}/execution/detail`, execution);
  }

  add(execution: ExecutionDto) {
    return this.http.post<executionRecord>(`${baseUrl}/execution`, execution);
  }

  getDetailByDate(date: Date) {
    return this.http
      .get<GroupedExecution>(`${baseUrl}/execution/detail/${date.getTime()}`)
      .pipe(
        map((resp) => {
          return resp;
        })
      );
  }
  getByDate(date: Date) {
    return this.http
      .get<{
        execution: { vigente: number; ejecutado: number };
        lastRecord: any;
      }>(`${baseUrl}/execution/${date.getTime()}`)
      .pipe(
        map((resp) => {
          return resp;
        })
      );
  }

  getExecutionByDepartments(date: Date) {
    return this.http
      .get<departmentExecution[]>(
        `${baseUrl}/execution/departments/${date.toISOString()}`
      )
      .pipe(
        map((resp) => {
          return resp;
        })
      );
  }

  getDetailsExecutionDepartment(date: Date, departmentInitials: string) {
    return this.http
      .get<detailDepartment[]>(
        `${baseUrl}/execution/departments/${departmentInitials}/${date.toISOString()}`
      )
      .pipe(
        map((resp) => {
          return resp[0];
        })
      );
  }

  getRecordsDetailed() {
    return this.http.get<any[]>(`${baseUrl}/execution/records`);
  }

  getRecordsSummary(limit: number, offset: number) {
    const params = new HttpParams()
      .set('limit', limit)
      .set('offset', limit * offset);
    return this.http.get<{ execution: executionRecord[]; length: number }>(
      `${baseUrl}/execution/records/summary`,
      {
        params,
      }
    );
  }
}
