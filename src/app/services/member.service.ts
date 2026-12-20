import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Member } from '../models/member.model';
import { environment } from '../../environments/environment.development';
import { PaginationParams } from '../models/helpers/paginationParams.model';
import { PaginatedResult } from '../models/helpers/paginatedResult';
import { PaginationHandler } from '../extensions/paginationHandler';
import { MemberParams } from '../models/helpers/member-params';

@Injectable({
  providedIn: 'root'
})
export class MemberService {
  private _http = inject(HttpClient);

  private readonly _baseApiUrl: string = environment.baseApiUrl + 'api/member/';
  private _paginationHandler = new PaginationHandler();

  getAll(memberParams: MemberParams): Observable<PaginatedResult<Member[]>> {
    const httpParams = this.getHttpParams(memberParams);

    return this._paginationHandler.getPaginatedResult<Member[]>(this._baseApiUrl + 'get-all', httpParams); // از طریق getpagination مقدارمون رو از بک اند میگیریم و
  }

  getByUserName(userName: string): Observable<Member> {
    let response$: Observable<Member> =
      this._http.get<Member>(this._baseApiUrl + 'get-by-userName/' + userName);

    return response$;
  }

  private getHttpParams(memberParams: MemberParams): HttpParams {
    let params = new HttpParams();  // اینجا یک پرمس از تایپ پرمس میسازیم که بتونیم داخلش چیزی بریزیم

    if (memberParams) {  // اگر مقدار برای سرچ و فیلتر وجود داشت
      params = params.append('search', memberParams.search);  // مقدار های ورودی رو اضافه میکنیم به مقدار هامون   اینجه یک اسمی رو میخواد پیدا کنه
      params = params.append('pageSize', memberParams.pageSize); // که این اطلاعات رو  در مثلا 10 صفحا
      params = params.append('pageNumber', memberParams.pageNumber); // صفحه ی مثلا شماره 2
      params = params.append('orderBy', memberParams.orderBy); // مثلا بر اساس اخرین بازدید
      params = params.append('minAge', memberParams.minAge); // حداقل سنش 20
      params = params.append('maxAge', memberParams.maxAge);//  حداکثر سنش  50
    }

    return params;// و اینجا هم این مقدار هارو به سمت بک اند میفرستیم تا مقدار هارو ست کنیم
  }
}
