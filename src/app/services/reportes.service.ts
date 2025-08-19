import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface ReporteVenta {
  idEvento: number;
  nombreEvento: string;
  totalTiquetesVendidos: number;
  ingresosTotales: number;
  categoriaMasVendida: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReportesService {
  private apiUrl = `${environment.apiUrl}/reporte-eventos`; 

  constructor(private http: HttpClient) {}

  getReporteEventos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
