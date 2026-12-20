import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoadingService } from '../services/loading.service';
import { delay, finalize } from 'rxjs';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);

  loadingService.loading();  // اینجا میگیم لودینگ رو فعال کنه

  return next(req).pipe(  // اینجا میگیم که بعد از ریکوس شروع کن 
    delay(2000), // به مدت 2 ثانیه 
    finalize(() => {   // پایانش
      loadingService.idle();  // اینجا هم میگیم غیر فعالش کن
    })
  );
};
