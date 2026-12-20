import { Component, inject } from '@angular/core';
import { AccountService } from '../../../services/account.service';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoggedInUser } from '../../../models/logged-in.model';
import { Observable, Subscription } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterLink, RouterModule } from '@angular/router';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { RegisterUser } from '../../../models/register-user.model';
import { MatRadioModule } from '@angular/material/radio';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    RouterModule, MatRadioModule,
    FormsModule, ReactiveFormsModule, MatFormFieldModule,
    MatButtonModule, MatInputModule, MatDatepickerModule
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {  // یعنی جاهای دیگه هم میتونیم از این کلاس استفاده کنیم.
  accountService = inject(AccountService);
  fB = inject(FormBuilder);

  userResponse: LoggedInUser | undefined | null;  // undifind یعنی هنوز مقدار دهی نشده
  error: string | undefined;
  subscribedRegisterUser: Subscription | undefined;
  passwordsNotMatch: boolean | undefined;

  minDate = new Date();  // این دوتا برای محدود کردن سن هستن
  maxDate = new Date();

  ngOnInit(): void {  // یعنی اولین قسمتی که اجرا میشه این قسمت هست به دلیل ng oninit
    const currentYear = new Date().getFullYear();  // سال فعلی رو میگیره از تایپ دیت و با متد گت 
    this.minDate = new Date(currentYear - 99, 0, 1);  // اینجا داریم از سال فعلی 99 تا کم میکنیم و قدیمی ترین تاریخ رو بدست میاریم  و بیشتر از اون نمیتونه ثبت نام کنه
    this.maxDate = new Date(currentYear - 18, 0, 1); // اینجا هم داریم از سال فلی 18 تا کم میکنیم به بزرگترین و جدیدترین تاریخ دست پیدا میکنیم و نمیتونیم بیشتر از اون کسی رو وارد کنیم  1 ژانویه
  }

  ngOnDestroy(): void {    // وقتی کاربر از صفحه رجیستر خارج میشه نمونه اش از صفحه پاک میشه تا حافظه ی گرفته نشه این پایان ngoninit هستش
    this.subscribedRegisterUser?.unsubscribe(); // یعنی اگر سابسکرایب... وجود داشته ان سابسکرایب رو اجرا کن
  }

  registerFg = this.fB.group({  // یک فرم به اسم رجیستر اف جی ساختیم که گروهیی از فیلد ها داخلشه
    genderCtrl: ['female', [Validators.required]],  // فیلد جنسیت مقدار اولیش فیمله و این ریکوایرد هست یعنی اجباری
    emailCtrl: ['', [Validators.required, Validators.maxLength(50), Validators.pattern(/^([\w\.\-]+)@([\w\-]+)((\.(\w){2,5})+)$/)]], // فیلد ایمیل که اجباریه و مقدار اولیه نداره کاربر باید خودش وارد کنه و با regex باید یک پترن خاص ایمیل رو داشته باشه
    userNameCtrl: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(30)]], // اینم اجباریه و باید بین 1 تا 30 تا کارکتر واردکنه
    passwordCtrl: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(20)]],
    confirmPasswordCtrl: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(20)]],
    dateOfBirthCtrl: ['', [Validators.required]],
  });

  get EmailCtrl(): FormControl {  // اینجا با get مقدارهامون رو از register میگیریم و با ctrl به هم کانکتشون میکنیم
    return this.registerFg.get('emailCtrl') as FormControl;  
  }

  get UserNameCtrl(): FormControl {
    return this.registerFg.get('userNameCtrl') as FormControl;
  }

  get DateOfBirthCtrl(): FormControl {
    return this.registerFg.get('dateOfBirthCtrl') as FormControl;
  }

  get PasswordCtrl(): FormControl {
    return this.registerFg.get('passwordCtrl') as FormControl;
  }

  get ConfirmPasswordCtrl(): FormControl {
    return this.registerFg.get('confirmPasswordCtrl') as FormControl;
  }

  get GenderCtrl(): FormControl {
    return this.registerFg.get('genderCtrl') as FormControl;
  }

  getDateOnly(dob: string | null): string | undefined {
    if (!dob) return undefined;  // اگر مقداری نبود دیگ نمیخواد کارهای اضافه انحجام بدیم

    let thDob: Date = new Date(dob); // اینجا داریم مقداری که یوزر وارد کرده رو تبدیل میکنیم به یک تاریخ و میفرستیم سمت بک
    return new Date(thDob.setMinutes(thDob.getMinutes() - thDob.getTimezoneOffset())).toISOString().slice(0, 10);  //اینجا ساعت سرور رو به     حالا قسمت اسلایس و ایزاو اس برای اینکه ما اون قسمت تاریخ رو برمیداریم و با کمک اسلایس فقط قسمت تاریخ رو برمیداریم utc تبدیل میکنیم تاموقع گرفتن سن به مشکل نخوریم
  }

  register(): void {
    const dob: string | undefined = this.getDateOnly(this.DateOfBirthCtrl.value);

    if (this.PasswordCtrl.value === this.ConfirmPasswordCtrl.value) {  // اگر مقدار ها با هم برابر بودن میتونه رجیستر کنه
      let user: RegisterUser = {
        email: this.EmailCtrl.value, // اینجه مقدار های وارد شده رو داخل این فیلد ها میزاریم تا بتونیم به سرور ارسال کنیم
        userName: this.UserNameCtrl.value,
        password: this.PasswordCtrl.value,
        confirmPassword: this.ConfirmPasswordCtrl.value,
        dateOfBirth: dob,
        gender: this.GenderCtrl.value
      }

      this.subscribedRegisterUser = this.accountService.register(user).subscribe({  // اینجا داریم یوزر رو با کمک سابسکرایب به سمت بک اند میفرستیم و با سابسکرایب میتونیم به ریکوست و ریسپانس دسترسی داشته باشیم
        next: (res) => console.log(res),  // وقتی درخواست موفقیت امیز بود داخل کنسول ریس رو لاگ بگیر
        error: (err) => console.log(err) // اگرم ارور داشت ارور رو لتگ بگیر
      })
    }
    else {
      this.passwordsNotMatch = true;  // و در اخر اگر هیچکدوم نبود یعنی پسورد برابر نیست پس تروس کن
    }
  }

}
