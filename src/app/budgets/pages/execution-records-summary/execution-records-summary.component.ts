import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PaginatorService } from 'src/app/shared/services/paginator.service';
import { ExecutionService } from '../../services/execution.service';
import { ExecutionRegisterDialogComponent } from '../../dialogs/execution-register-dialog/execution-register-dialog.component';
import { executionRecord } from '../../interfaces/execution-records.interface';
import { LoadInformationComponent } from '../../dialogs/load-information/load-information.component';

@Component({
  selector: 'app-execution-records-summary',
  templateUrl: './execution-records-summary.component.html',
  styleUrls: ['./execution-records-summary.component.scss'],
})
export class ExecutionRecordsSummaryComponent {
  dataSource: executionRecord[] = [];
  displayedColumns: string[] = ['user', 'total', 'execute', 'date'];
  constructor(
    private paginatorService: PaginatorService,
    private executionService: ExecutionService,
    public dialog: MatDialog
  ) {
    this.getRecords();
  }

  getRecords() {
    this.executionService
      .getRecordsSummary(
        this.paginatorService.limit,
        this.paginatorService.offset
      )
      .subscribe((data) => {
        this.dataSource = data.execution;
        this.paginatorService.length = data.length;
      });
  }

  addExecution() {
    const dialogRef = this.dialog.open(ExecutionRegisterDialogComponent, {
      width: '600px',
    });
    dialogRef.afterClosed().subscribe((result: executionRecord) => {
      if (result) {
        this.getRecords();
      }
    });
  }

  upload() {
    const dialogRef = this.dialog.open(LoadInformationComponent, {
      width: '1200px',
    });
    dialogRef.afterClosed().subscribe((result: executionRecord) => {
      if (result) {
        this.getRecords();
      }
    });
  }
}
