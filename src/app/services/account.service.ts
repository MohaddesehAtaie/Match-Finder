import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { map, Observable } from 'rxjs';
import { LoggedInUser } from '../models/logged-in.model';
import { Login } from '../models/login.model';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment.development';
import { RegisterUser } from '../models/register-user.model';

@Injectable({  // نشون دهنده سرویس بودن این کلاس که درر تمام جاها میشه ازش استفاده کرد.
  providedIn: 'root'
})
export class AccountService {
  http = inject(HttpClient);
  router = inject(Router);
  loggedInUserSig = signal<LoggedInUser | null>(null);  // اطلاعات کاربر فعلی رو نگه میداره.
  platformId = inject(PLATFORM_ID);

  private readonly _baseApiUrl: string = environment.baseApiUrl + 'api/';

  register(userInput: RegisterUser): Observable<LoggedInUser | null> {
    let response$: Observable<LoggedInUser | null> =
      this.http.post<LoggedInUser>(this._baseApiUrl + 'account/register', userInput)
        .pipe(map(response => {
          if (response) {
            this.setCurrentUser(response);

            this.router.navigateByUrl('members/member-list');
          }

          return null;
        }));

    return response$;
  }

  login(userInput: Login): Observable<LoggedInUser | null> {
    let response$: Observable<LoggedInUser | null> =
      this.http.post<LoggedInUser>(this._baseApiUrl + 'account/login', userInput)
        .pipe(map(response => {
          if (response) {
            this.setCurrentUser(response);

            this.router.navigateByUrl('members/member-list');
          }

          return null;
        }));

    return response$;
  }

  authorizeLoggedInUser(): void {  //  این متد قراره چک کنه یوزر توکن داره یا نه و فقط برای چک کردنه هستش و اگر ارور وجود داشت ابن متد اجرا میشه.
    this.http.get<LoggedInUser>(this._baseApiUrl + 'account').subscribe({
      error: (err) => {
        console.log(err.error);
        this.logout();
      }
    });
  }

  setCurrentUser(loggenInUser: LoggedInUser): void {  // این متد سه کار انجام میده  یکیش نقش حکاربر رو مشخص میکنه و اطلاعات رو در سگنال ذخیره میکنه و در لوکال استوریج هم ذخیره میکنه
    this.setLoggedInUserRoles(loggenInUser);

    this.loggedInUserSig.set(loggenInUser);

    if (isPlatformBrowser(this.platformId))
      localStorage.setItem('loggedIn', JSON.stringify(loggenInUser));
  }

  setLoggedInUserRoles(loggedInUser: LoggedInUser): void {
    loggedInUser.roles = [];  // چون امکان داره یک یوزر چندین رول داشته باشه برای همین یک لیستی رو میگیریم // اینجا داریم رول هارو از توکن خارج میکنیم تا بهشون دسترسی داشته باشیم

    const roles: string | string[] = JSON.parse(atob(loggedInUser.token.split('.')[1])).roles; //  توکن ما از سه قسمت تشکیل شده که با کمک . از هم دیگه جدا شدن برای همین با کمک . اونارو تقسیم میکنمیم و چون ما به قسمت وسطش نیاز داریم میگیم 1 بعد از نقطه رو جدا کن و براش دار با atob ما مقدار توکن رو میخونیم

    Array.isArray(roles) ? loggedInUser.roles = roles : loggedInUser.roles.push(roles); // اگر رول ما یدونه بود push میکنیم  و اگر لیست بود هم که به رول اضافه میکنیم.
  }

  logout(): void {
    this.loggedInUserSig.set(null);

    if (isPlatformBrowser(this.platformId))
      localStorage.clear();

    this.router.navigateByUrl('account/login');
  }
}
