import { Component } from '@angular/core';
import { collectionRecord } from '../../interfaces/collection-record';
import { CollectionService } from '../../services/collection.service';
import { PaginatorService } from 'src/app/shared/services/paginator.service';
import { MatDialog } from '@angular/material/dialog';
import { RegisterComponent } from '../register/register.component';
import { LoadInformationComponent } from '../../dialogs/load-information/load-information.component';

@Component({
  selector: 'app-collection-records',
  templateUrl: './collection-records.component.html',
  styleUrls: ['./collection-records.component.scss'],
})
export class CollectionRecordsComponent {
  dataSource: collectionRecord[] = [];
  displayedColumns: string[] = [
    'user',
    'actividades',
    'tasas',
    'vehiculos',
    'inmuebles',
    'total',
    'date',
  ];
  constructor(
    private readonly collectioService: CollectionService,
    private readonly paginatorService: PaginatorService,
    public dialog: MatDialog
  ) {
    this.getRecords();
  }
  getRecords() {
    this.collectioService
      .getRecords(this.paginatorService.limit, this.paginatorService.offset)
      .subscribe((data) => {
        this.dataSource = data.records;
        this.paginatorService.length = data.length;
      });
  }
  addCollection() {
    const dialogRef = this.dialog.open(RegisterComponent, { width: '600px' });
    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        this.getRecords();
      }
    });
  }
  upload() {
    const dialogRef = this.dialog.open(LoadInformationComponent, {
      width: '1200px',
    });
    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        this.getRecords();
      }
    });
  }
}
