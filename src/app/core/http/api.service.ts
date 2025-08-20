import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RequestOptions {
  params?: Record<string, any> | HttpParams;
  headers?: Record<string, string> | HttpHeaders;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  get<T>(url: string, opt: RequestOptions = {}): Observable<T> {
    return this.http.get<T>(url, this.mapOptions(opt));
  }
  post<T>(url: string, body: any, opt: RequestOptions = {}): Observable<T> {
    return this.http.post<T>(url, body, this.mapOptions(opt));
  }
  put<T>(url: string, body: any, opt: RequestOptions = {}): Observable<T> {
    return this.http.put<T>(url, body, this.mapOptions(opt));
  }
  delete<T>(url: string, opt: RequestOptions = {}): Observable<T> {
    return this.http.delete<T>(url, this.mapOptions(opt));
  }

  private mapOptions(opt: RequestOptions) {
    const params = opt.params instanceof HttpParams ? opt.params : new HttpParams({ fromObject: opt.params ?? {} });
    const headers = opt.headers instanceof HttpHeaders ? opt.headers : new HttpHeaders(opt.headers ?? {});
    return { params, headers };
  }
}
