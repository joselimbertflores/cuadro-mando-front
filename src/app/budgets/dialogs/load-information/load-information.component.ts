import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import Swal from 'sweetalert2';
import { read, utils } from 'xlsx';
import { ExecutionService } from '../../services/execution.service';
import { ExcelDataEarning } from '../../interfaces/earning.model';
import { EarningDto, ProjectionDto } from '../../dtos/earning.dto';
import { CollectionService } from '../../services/collection.service';
import { ExecutionDetailDto } from '../../dtos';
import { excelDataExecution } from '../../interfaces';
import { ExecutionSummaryDto } from '../../dtos/execution-summary.dto';

enum validDataToUpload {
  EXECUTION = 'execution',
  EXECUTION_SUMMARY = 'execution_summary',
  COLLECTION = 'collection',
  PROJECTION = 'projection_collection',
}
@Component({
  selector: 'app-load-information',
  templateUrl: './load-information.component.html',
  styleUrls: ['./load-information.component.scss'],
})
export class LoadInformationComponent {
  dateUpload = new Date();
  selectedTypeData: validDataToUpload;
  typesExcelData = [
    {
      value: validDataToUpload.EXECUTION,
      viewValue: 'EJECUCION PRESUPUESTARIA',
    },
    {
      value: validDataToUpload.EXECUTION_SUMMARY,
      viewValue: 'RESUMEN EJECUCION',
    },
    {
      value: validDataToUpload.COLLECTION,
      viewValue: 'RECAUDACION POR RUBROS',
    },
    {
      value: validDataToUpload.PROJECTION,
      viewValue: 'PROYECCION RECAUDACION',
    },
  ];
  dataSource: any[] = [];
  displayedColumns: string[] = [];

  constructor(
    private executionService: ExecutionService,
    private earningService: CollectionService,
    public dialogRef: MatDialogRef<LoadInformationComponent>
  ) {}

  async loadExcelFile(typeData: validDataToUpload) {
    const { value: file } = await Swal.fire({
      title: 'Seleccione el archivo a cargar',
      text: 'Formatos permitidos :ods, csv, xlsx',
      input: 'file',
      showCancelButton: true,
      confirmButtonText: 'Aceptar',
      cancelButtonText: 'Cancelar',
      inputAttributes: {
        accept:
          '.ods, csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel',
        'aria-label': 'Cargar archivo excel',
      },
    });
    if (file) {
      const reader = new FileReader();
      reader.readAsBinaryString(file);
      reader.onload = (e) => {
        const wb = read(reader.result, {
          type: 'binary',
          cellDates: true,
        });
        const data = utils.sheet_to_json<any>(wb.Sheets[wb.SheetNames[0]]);
        this.dataSource = [...data];
        this.displayedColumns = Object.keys(data[0]);
        this.selectedTypeData = typeData;
      };
    } else {
      this.selectedTypeData = undefined;
      this.dataSource = [];
      this.displayedColumns = [];
    }
  }

  save() {
    switch (this.selectedTypeData) {
      case validDataToUpload.EXECUTION:
        this.uploadExecution();
        break;
      case validDataToUpload.PROJECTION:
        this.uploadProjectionEarning();
        break;
      case validDataToUpload.COLLECTION:
        this.uploadCurrentEarning();
        break;
      case validDataToUpload.EXECUTION_SUMMARY:
        this.uploadExecutionSummary();
        break;
      default:
        Swal.fire({
          icon: 'warning',
          title: 'FORMATO DE SUBIDA NO DEFINIDO',
          text: 'Vuelva a seleccionar el archivo',
          confirmButtonText: 'Aceptar',
        });
        break;
    }
  }
  uploadExecution() {
    const execution = ExecutionDetailDto.fromExcel(
      this.dataSource,
      this.dateUpload
    );
    this.executionService.uploadDetails(execution).subscribe((execution) => {
      this.dialogRef.close(execution);
    });
  }
  uploadExecutionSummary() {
    const executionSummary: ExecutionSummaryDto[] = this.dataSource.map(
      (element) => ExecutionSummaryDto.fromExcel(element)
    );
    this.executionService.uploadSummary(executionSummary).subscribe((resp) => {
      this.dialogRef.close(resp);
    });
  }

  uploadCurrentEarning() {
    const excelData: ExcelDataEarning[] = this.dataSource;
    const earnings: EarningDto[] = excelData.map((el) => {
      return {
        ACTIVIDADES: el.ACTIVIDADES,
        INMUEBLES: el.INMUEBLES,
        TASAS: el.TASAS,
        VEHICULOS: el.VEHICULOS,
        date: el.FECHA,
      };
    });
    this.earningService.uploadEarning(earnings).subscribe((bool) => {
      this.dialogRef.close();
    });
  }

  uploadProjectionEarning() {
    const excelData: ExcelDataEarning[] = this.dataSource;
    let projection: ProjectionDto = {
      months: [],
      year: this.dateUpload.getFullYear(),
    };
    excelData.map((element) => {
      projection.months.push(element);
    });
    this.earningService.addProjection(projection).subscribe((projection) => {
      this.dialogRef.close();
    });
  }

  disableSave(): boolean {
    if (this.dataSource.length > 0 && this.selectedTypeData) return false;
    return true;
  }
}
