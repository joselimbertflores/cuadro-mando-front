import { Component, Inject } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';

@Component({
  selector: 'app-comparison-earning',
  templateUrl: './comparison-earning.component.html',
  styleUrls: ['./comparison-earning.component.scss']
})
export class ComparisonEarningComponent {
  year = new Date().getFullYear()
  type: string = ''
  constructor(@Inject(MAT_BOTTOM_SHEET_DATA) public data: any,
    private _bottomSheetRef: MatBottomSheetRef<ComparisonEarningComponent>) {
  }
  save() {
    this._bottomSheetRef.dismiss({ year: this.year, type: this.type })
  }

}
