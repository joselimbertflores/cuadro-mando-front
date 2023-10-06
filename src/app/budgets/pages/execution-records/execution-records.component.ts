import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ExecutionService } from '../../services/execution.service';
import { PaginatorService } from 'src/app/shared/services/paginator.service';
import { LoadInformationComponent } from '../../dialogs/load-information/load-information.component';
import { executionRecord } from '../../interfaces/execution-records.interface';

@Component({
  selector: 'app-execution-records',
  templateUrl: './execution-records.component.html',
  styleUrls: ['./execution-records.component.scss'],
})
export class ExecutionRecordsComponent {
  dataSource: executionRecord[] = [];
  displayedColumns: string[] = ['user', 'total', 'execute', 'date'];

  constructor(
    public dialog: MatDialog,
    private executionService: ExecutionService,
    private readonly paginationService: PaginatorService
  ) {
    this.getExecution();
  }

  uploadData() {
    const dialogRef = this.dialog.open(LoadInformationComponent, {
      width: '1600px',
    });
    // dialogRef.afterClosed().subscribe((result: ExecutionGroup) => {
    //   if (result) {
    //     const index = this.dataSourceExecution.data.findIndex(
    //       (el) => el._id === result._id
    //     );
    //     if (index > -1) {
    //       this.dataSourceExecution.data[index] = result;
    //     } else {
    //       this.dataSourceExecution.data.unshift(result);
    //     }
    //     this.dataSourceExecution = new MatTableDataSource(
    //       this.dataSourceExecution.data
    //     );
    //   }
    // });
  }

  getExecution() {
    // this.executionService.getRecords().subscribe((data) => {
    //   this.dataSource = data;
    //   // this.paginationService.length = data.length;
    // });
  }
}
