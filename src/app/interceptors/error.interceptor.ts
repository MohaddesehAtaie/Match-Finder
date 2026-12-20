import { isPlatformBrowser } from '@angular/common';
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NavigationExtras, Router } from '@angular/router';
import { catchError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID);
  const router = inject(Router);
  const snack = inject(MatSnackBar);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err) {
        switch (err.status) {  // اگر مقدار ارورمون استتوسش هر کدوم از این عداد ها بود اون رو اجرا کن
          case 400: //  bad requst اگر 400 بود این اجرا شه
            if (err.error.errors) {  // اینجا چک میکنه که این err داخلش حاوی اطلاعات errors وجود داشت
              const modelStateErrors: string[] = []; //  اینجا یک وریبل میسازیم برای گرفتن یک لیستی از همون تایپ تا بتونیم لیستی از ارور رو بگیریم
              for (const key in err.error.errors) { // اینجا داخل لیست ارور رو میخونه و اون اروری که بهش خوردیم رو به عنئان کلید برمیداره و با همون 
                modelStateErrors.push(err.error.errors[key]); // در این خط میفرستیمش به سمت کلاینت
              }
              throw modelStateErrors; // اینجا هم در اخر ارور رو پرت میکنه
            }
            else {  // در غیر اینصورت اگر اروری که اومده هیچکدوم از اون لیستا نبود یک ارور بای این قابلیت ها میفرستیم 
              snack.open(err.error, 'Close', { horizontalPosition: 'center', verticalPosition: 'top', duration: 7000 });
            }
            break; // اینجا شرط تموم میشه ویا این کیس به پایان میرسه
          case 401:  //  unuthriz اگر 401 بود 
            snack.open('You are unauthorized', 'Close', { horizontalPosition: 'center', verticalPosition: 'top', duration: 7000 });

            if (isPlatformBrowser(platformId))  // اگر برنامه در مرورگر اجرا شد 
              localStorage.clear();  // لوکال استوریجش رو پاک کن چون نباید اطلاعات سیو بشه وقتی درست ثبت نام نشده 

            router.navigateByUrl('account/login')
            break;
          case 403:  // اگر 403 بود forbidden  یعنی کاربری اجازه وارد شدن به بخش های مختلف که ما تعیین میکنیم رو نداره
            router.navigateByUrl('/no-access');
            break;
          case 404:  // اگر 404 بود یعنی پیدا نشده  چیزی که دنبایش میگردیم
            router.navigateByUrl('/not-found');
            break;
          case 500:  // اگر 500 بود یعنی مشکل از سروره یعنی از کد ما مشکل هست نه کاربر
            const navigationExtras: NavigationExtras = { state: { error: err.error } };  //یک وریبل داریم که تایپش همونو نویگیته که داخلش داریم مقداری که داخل لیست errors ارور هستش 
            router.navigateByUrl('/server-error', navigationExtras); // اینطوری ما میتونم اون خطا رو داشته باشیم تا بتونیم تو اون صفحه ای که میگیم نمایش بدیم این رو
            break;
          default:
            snack.open('Something unexpecent went wrong.', 'Close', { horizontalPosition: 'center', verticalPosition: 'top', duration: 7000 });
            console.log(err);  // اگر هیچکدومشون نبود این پیغام رو نمایش بده که یعنی یهه خطایی غیرقابل پیش بینی رخ داده و اینطوری داخل کنسول اون ارور رو میگیریم تا بتونیم به ارور دسترسی داشت باشیم
            break;
        }
      }
      throw err;  // این هم برای اینکه به کامپوننتی که درخواسن ازش اومده بگیم که این با ارور مواجه شد
    })
  );
};
