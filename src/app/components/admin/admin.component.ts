import { Component, inject } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserWithRole } from '../../models/user-with-role';
import { take } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatTableModule, MatButtonModule, MatIconModule
  ],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {
  private _adminService = inject(AdminService);
  private _snackbar = inject(MatSnackBar);

  displayedColums = ['no', 'userName', 'active-roles', 'delete-user']; // اینجا داریم زیر هم اینهارو پرینت میگیریم برای جدولمون
  usersWithRoles: UserWithRole[] = [];

  ngOnInit(): void {  // همین که این کامپوننت اجرا شد اول از همه متد شو رو اجرا کن
    this.showAllUsersWithRoles();
  }

  showAllUsersWithRoles(): void {
    this._adminService.getUsersWithRoles()
      .pipe(take(1)) // اینجابا پایپ 1 مقدار رو دریافت میکنیم
      .subscribe({  //اینجا با سابسکرایب عملیات گرفتن رو شروع میکنیم
        next: (res) => this.usersWithRoles = res  // وقتی ریس ما با موفقیت از بک اومد داخل یوزر ویت رول بزار 
      });
  }

  deleteUser(index: number, userName: string): void {  // اسم کسی کعه قراره پاک شه با ایندکسش یوزر نیم رو میگیریم تا از بک اند هم بتونیم پاکش کنیم
    this._adminService.deleteUser(userName)  // از سرویس متد دیلیت رو صدا میزنیم  و نام کاربری رو بهش میدیم
      .pipe(take(1))  // اینجا فقط یک مقدار رو میگیریم 
      .subscribe({  // دباره عملیات رو شروع میکنیم
        next: (res) => {  // اگر ریسپانس اومد و موفقیت امیز بود
          this._snackbar.open(res.message, 'Close', {    // یک اسنک بار باز کن و یک پیغام که از بک اند میاد رو نشون بده
            horizontalPosition: 'center',
            verticalPosition: 'top',
            duration: 5000
          });

          if (this.usersWithRoles)   // اینجا هم برای اینکه از فرانت هم پاک بشه چک میکنیم میگیم اگر مقدار داشت
            this.usersWithRoles = [  // یک لیست داریم میسازیم تا بتونیم کارهای پایین رو انجام بدیم
              ...this.usersWithRoles.slice(0, index),  // اینجا با اسلایس قبل از مقداری که انتخاب شده رو انتخاب میکنه و برای خودش نگه میداره
              ...this.usersWithRoles.slice(index + 1)  // اینجا هم بعد از مقداری که انتخاب شده رو برای خودش نگهمیداره
            ]  // اینطوری ایندکس انتخابی از لیست انتخاب میشه 
        }  // Sperad operator =این برای اینکه بتونیم لیست قبلی رو به لیست جدید اضافه کنیم اینطوری همه ی لیست رو یکجا داریم
      });
  }
}
