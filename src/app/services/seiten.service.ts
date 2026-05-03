import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SeitenTitleDto, SeiteDto, CreateSeiteRequestDto } from '../models/seiten.model';

@Injectable({
  providedIn: 'root'
})
export class SeitenService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/seiten';

  getSeitenTitles(): Observable<SeitenTitleDto[]> {
    return this.http.get<SeitenTitleDto[]>(`${this.apiUrl}/titles`);
  }

  getSeite(seitenId: number): Observable<SeiteDto> {
    return this.http.get<SeiteDto>(`${this.apiUrl}/${seitenId}`);
  }

  createSeite(request: CreateSeiteRequestDto): Observable<SeitenTitleDto> {
    return this.http.post<SeitenTitleDto>(this.apiUrl, request);
  }
}
