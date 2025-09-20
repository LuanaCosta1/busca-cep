import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CepResponse } from '../models/cep-response';

@Injectable({
  providedIn: 'root'
})
export class CepService {
  private readonly API_URL = 'https://cep.awesomeapi.com.br/json/';

  constructor(private httpClient: HttpClient) { }

  

  getAddressByCep(cep: string): Observable<any> {
    return this.httpClient.get(`${this.API_URL}/${cep}`);
  }

}
