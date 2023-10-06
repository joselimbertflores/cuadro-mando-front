import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import {
  ComparisonEarningData,
  Earning,
  Projection,
} from '../interfaces/earning.model';
import { map } from 'rxjs';
import { EarningDto, ProjectionDto } from '../dtos/earning.dto';
import { collectionRecord } from '../interfaces/collection-record';
import { groupedCollection, groupedCollectionPerMounth } from '../interfaces';
import { projectionCollection } from '../interfaces/collection-projection.interfac';

const baseUrl = environment.baseUrl;
@Injectable({
  providedIn: 'root',
})
export class CollectionService {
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
  getCurrentCollection(date: Date) {
    return this.http
      .get<groupedCollection>(`${baseUrl}/earnings/${date.getTime()}`)
      .pipe(
        map((resp) => {
          return resp;
        })
      );
  }

  getCollectionPerMonth(date: Date) {
    return this.http
      .get<{
        collection: groupedCollectionPerMounth[];
        projection: projectionCollection;
      }>(`${baseUrl}/earnings/comparison/projection/${date.getTime()}`)
      .pipe(
        map((resp) => {
          let acumulate = 0;
          return resp.projection.months.map((monthProjection, index) => {
            const dateMonth = new Date(date.getFullYear(), index + 1, 1);
            const totalMonthProjection = Object.values(monthProjection).reduce(
              (a, b) => a + b,
              0
            );
            const monthCollection = resp.collection.find(
              (values) => values._id === index + 1
            );

            if (!monthCollection) {
              return {
                projection: totalMonthProjection,
                collection: 0,
                difference: totalMonthProjection,
                acumulate,
                status: 'Pendiente',
                dateMonth,
              };
            }
            const { _id, ...values } = monthCollection;
            const totalMonthCollection = Object.values(values).reduce(
              (a, b) => a + b,
              0
            );
            const difference = totalMonthCollection - totalMonthProjection;
            acumulate = acumulate + difference;
            return {
              projection: totalMonthProjection,
              collection: totalMonthCollection,
              difference,
              acumulate,
              status: difference > 0 ? 'EXCEDENTE' : 'DEFICIT',
              dateMonth,
            };
          });
        })
      );
  }
}
