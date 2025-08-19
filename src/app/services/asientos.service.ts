import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface Asiento {
  idAsientos: number;
  numeroAsiento: string;
  idEvento: number;
  recinto: number;
  categoriaAsiento: number;
  catalogoEstadoAsiento_idCatalogoEstadoAsiento: number;
}

@Injectable({ providedIn: 'root' })
export class AsientosService {
  private apiUrl = `${environment.apiUrl}/asientos`;

  constructor(private http: HttpClient) {}

  obtenerAsientos(): Observable<Asiento[]> {
    return this.http.get<Asiento[]>(this.apiUrl);
  }

  obtenerAsientosPorEvento(idEvento: number): Observable<Asiento[]> {
    return this.http.get<Asiento[]>(this.apiUrl);
  }

  registrarAsiento(asiento: Omit<Asiento, 'idAsientos'>): Observable<any> {
    return this.http.post<any>(this.apiUrl, asiento);
  }

  actualizarAsiento(id: number, asiento: Partial<Asiento>): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, asiento);
  }

  eliminarAsiento(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}


