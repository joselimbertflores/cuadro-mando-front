import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { MatDialog } from '@angular/material/dialog';
import { UserDialogComponent } from '../../dialogs/user-dialog/user-dialog.component';
import { user } from '../../interfaces/user.interface';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
})
export class UsersComponent {
  displayedColumns: string[] = ['login', 'name', 'role', 'options'];
  dataSource: user[] = [];
  constructor(
    private readonly userService: UserService,
    public dialog: MatDialog
  ) {
    this.userService.findAll().subscribe((data) => {
      this.dataSource = data;
    });
  }

  add(): void {
    const dialogRef = this.dialog.open(UserDialogComponent, { width: '800px' });
    dialogRef.afterClosed().subscribe((result: user) => {
      if (result) {
        this.dataSource = [result, ...this.dataSource];
      }
    });
  }
  edit(user: user) {
    const dialogRef = this.dialog.open(UserDialogComponent, {
      width: '800px',
      data: user,
    });
    dialogRef.afterClosed().subscribe((result: user) => {
      if (result) {
        const index = this.dataSource.findIndex(
          (element) => element._id === result._id
        );
        this.dataSource[index] = result;
        this.dataSource = [...this.dataSource];
      }
    });
  }
  delete(user: user) {
    this.userService.delete(user._id).subscribe((resp) => {
      console.log(resp);
      const index = this.dataSource.findIndex(
        (element) => element._id === resp._id
      );
      this.dataSource[index] = resp;
      this.dataSource = [...this.dataSource];
    });
  }
}
