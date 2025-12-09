import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Maravilla } from './maravilla';

@Injectable({
  providedIn: 'root'
})
export class WonderService {

  private apiUrl = 'https://raw.githubusercontent.com/Uniandes-isis2603/recursos-isis2603/master/json/wonders.json';

  constructor(private http: HttpClient) { }

  getWonders(): Observable<Maravilla[]> {
    return this.http.get<Maravilla[]>(this.apiUrl);
  }
}