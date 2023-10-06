import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import { groupedExecutionDetail } from '../interfaces/execution-group.interface';
import { map } from 'rxjs';
import { ExecutionDetailDto, ExecutionDto } from '../dtos';
import { executionRecord } from '../interfaces/execution-records.interface';
import { user } from 'src/app/admin/interfaces/user.interface';
import { executionDetail } from '../interfaces';
import { ExecutionSummaryDto } from '../dtos/execution-summary.dto';

const baseUrl = environment.baseUrl;
@Injectable({
  providedIn: 'root',
})
export class ExecutionService {
  constructor(private http: HttpClient) {}

  add(execution: ExecutionDto) {
    return this.http.post<executionRecord>(`${baseUrl}/execution`, execution);
  }
  uploadDetails(execution: ExecutionDetailDto) {
    return this.http.post<any>(`${baseUrl}/execution/upload/detail`, execution);
  }
  uploadSummary(executionSummary: ExecutionSummaryDto[]) {
    return this.http.post<executionRecord>(
      `${baseUrl}/execution/upload/summary`,
      { data: executionSummary }
    );
  }

  getDetailByDate(date: Date) {
    return this.http.get<groupedExecutionDetail>(
      `${baseUrl}/execution/detail/${date.getTime()}`
    );
  }
  getByDate(date: Date) {
    return this.http
      .get<{
        execution: { vigente: number; ejecutado: number };
        lastRecord: { user: user; date: string };
      }>(`${baseUrl}/execution/${date.getTime()}`)
      .pipe(
        map((resp) => {
          return resp;
        })
      );
  }

  getExecutionByDepartment(date: Date, departmentInitials: string) {
    return this.http
      .get<executionDetail[]>(
        `${baseUrl}/execution/departments/${departmentInitials}/${date.toISOString()}`
      )
      .pipe(
        map((resp) => {
          const newData = resp.map(({ ejecutado, presupVig, ...values }) => {
            const percent = (ejecutado * 100) / presupVig;
            return {
              ...values,
              ejecutado,
              presupVig,
              percent: Number.isNaN(percent) ? 0 : percent,
            };
          });
          return newData;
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
