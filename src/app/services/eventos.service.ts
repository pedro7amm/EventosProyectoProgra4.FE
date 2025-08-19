// src/app/services/eventos.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface Evento {
  idEventos: number;
  nombre: string;
  descripcion: string;
  fechaHora: string;
  aforo: number;
  fechaDeVenta:string;
  catalogoEstadoVenta_idCatalogoEstadoVenta: number;
  promotor: number;
  idRecinto: number;
  url: string;
}

@Injectable({
  providedIn: 'root'
})
export class EventosService {

  private apiUrl = `${environment.apiUrl}/eventos`; 
  constructor(private http: HttpClient) { }

  obtenerEventos(): Observable<Evento[]> {
    return this.http.get<Evento[]>(this.apiUrl);
  }

  registrarEventos(eventos: any):Observable<any>{
    return this.http.post<any>(this.apiUrl, eventos);
  }

  actualizarEventos(id: number, eventos: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, eventos);
  }
  
  eliminarEventos(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  obtenerEventoPorId(id: number): Observable<Evento> {
    return this.http.get<Evento>(`${this.apiUrl}/${id}`);
  }
}
