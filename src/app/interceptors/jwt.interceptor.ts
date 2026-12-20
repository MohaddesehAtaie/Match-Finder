import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { LoggedInUser } from '../models/logged-in.model';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {  // اینجا مدرخواست رو میگیریم و چک میکنیم و در نهایت به راه خودش ادامه میده
  const platformId = inject(PLATFORM_ID);

  if (isPlatformBrowser(platformId)) { // ایا برنامه اجرا شده اگر اره
    const loggedInUserStr: string | null = localStorage.getItem('loggedIn');  // مقدار لاگین رو بگیر

    if (loggedInUserStr) {  // اگر مقدار لاگین وجود داشت اون رو تبدیل کن به یک ابجکت اینطور به قسمت توکن دسترسی داریم
      const loggedInUser: LoggedInUser = JSON.parse(loggedInUserStr);

      req = req.clone({  //یک کپی از درخواست میسازی چون دره=خواست های http  تغییر ناپذیر یا immutabel هستن
        setHeaders: {  // میخوایم یم مقدار جدیدی رو به هدر توکن اضافه کنیم
          Authorization: `Bearer ${loggedInUser.token}`  // اینجا هم به توکن کاربر برر رو اضافه میکنیم چون ما قبلا بررر رو پاک کردیم 
        }
      })
    }  // `بک تیک برای اینه که مقدار متغییر رو داخلش بزراه  اینحا هم مقدار توکن رو داخل ببر میزاره 
  } // خلاصه اینه که درخواستی که داره میاد اگر توکن داشت که اون مقدار رو بهش اضافه میکنه اگر نداشت بدون هدر به راه خودش ادامه میده اینطوری کسی که توکن داره رو میتونیم احراز هویت کنیم 

  return next(req);
};
