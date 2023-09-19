import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import {
  ComparisonEarningData,
  Earning,
  GroupedEarning,
  Projection,
} from '../interfaces/earning.model';
import { map } from 'rxjs';
import { EarningDto, ProjectionDto } from '../dtos/earning.dto';
import { currentEarning } from '../interfaces/earning.interface';
import { collectionRecord } from '../interfaces/collection-record';

const baseUrl = environment.baseUrl;
@Injectable({
  providedIn: 'root',
})
export class EarningService {
  constructor(private http: HttpClient) {}

  addEarning(earning: EarningDto) {
    return this.http.post<Earning>(`${baseUrl}/earnings`, earning);
  }
  uploadEarning(earnings: EarningDto[]) {
    return this.http.post<boolean>(`${baseUrl}/earnings/upload`, earnings);
  }
  getRecords(limit: number, offset: number) {
    const params = new HttpParams()
      .set('limit', limit)
      .set('offset', limit * offset);
    return this.http.get<{ records: collectionRecord[]; length: number }>(
      `${baseUrl}/earnings`,
      { params }
    );
  }
  addProjection(projection: ProjectionDto) {
    return this.http.post<Projection>(
      `${baseUrl}/earnings/projection`,
      projection
    );
  }
  getCurrentEarning(date: Date) {
    return this.http
      .get<currentEarning>(`${baseUrl}/earnings/${date.getTime()}`)
      .pipe(
        map((resp) => {
          return resp;
        })
      );
  }
  getComparisonData(date: Date) {
    return this.http
      .get<ComparisonEarningData[]>(
        `${baseUrl}/earnings/comparison/${date.getTime()}`
      )
      .pipe(
        map((resp) => {
          return resp;
        })
      );
  }
  getComparisonProjection(date: Date) {
    return this.http
      .get<{ earning: ComparisonEarningData[]; projection: Projection }>(
        `${baseUrl}/earnings/comparison/projection/${date.getTime()}`
      )
      .pipe(
        map((resp) => {
          return resp;
        })
      );
  }
}
