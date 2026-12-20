import { inject, Injectable, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private _spinnerService = inject(NgxSpinnerService);

  loading(): void {
    this._spinnerService.show(); // وقتی عملیات شروع شد نمیاش بده
  }

  idle(): void {
    this._spinnerService.hide(); // وقتی عملیات تموم شد مخفیش کن
  }
}
