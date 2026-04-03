import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BiodataService {
  private http = inject(HttpClient);
private base = 'http://127.0.0.1:8000/api/profile';
  getProfile(): Observable<any>  { return this.http.get(`${this.base}/`); }
  getSkills(): Observable<any>   { return this.http.get(`${this.base}/skills`); }
  getHobbies(): Observable<any>  { return this.http.get(`${this.base}/hobbies`); }

  getEducation(): Observable<any>  { return this.http.get(`${this.base}/education`); }
  getCollege(): Observable<any>    { return this.http.get(`${this.base}/education/college`); }
  getSeniorHigh(): Observable<any> { return this.http.get(`${this.base}/education/senior-high`); }
  getElementary(): Observable<any> { return this.http.get(`${this.base}/education/elementary`); }

  getWorkExperience(): Observable<any> { return this.http.get(`${this.base}/work-experience`); }
  getGaisano(): Observable<any>        { return this.http.get(`${this.base}/work-experience/gaisano`); }
  getChowking(): Observable<any>       { return this.http.get(`${this.base}/work-experience/chowking`); }
  getMinuteBurger(): Observable<any>   { return this.http.get(`${this.base}/work-experience/minute-burger`); }
}