import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ApiResponseRM, CharacterRM} from '../common/interfaces';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private readonly httpClient: HttpClient = inject(HttpClient);
  private readonly urlBase =
    'https://rickandmortyapi.com/api/character/';

  getDataRM(page: number): Observable<ApiResponseRM>{
    return this.httpClient.get<ApiResponseRM>(
      this.urlBase +'?page=' + page
    )
  }

  getOneCharacter(id: number): Observable<CharacterRM>{
    return this.httpClient.get<CharacterRM>(
      this.urlBase + id
    )
  }
}
