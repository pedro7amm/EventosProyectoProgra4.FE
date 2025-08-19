import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface Tiquete {
  idTiquetes: number;
  fechaEmision: string;
  idCatalogoEstadoTiquete: number;
  usuario: number;
  asientosCompras_Asientos_IdAsientos: number;
  asientosCompras_Asientos_IdEvento: number;
  asientosCompras_Compras_IdCompras: number;
}

@Injectable({ providedIn: 'root' })
export class TiquetesService {
  private apiUrl = `${environment.apiUrl}/tiquetes`;

  constructor(private http: HttpClient) {}

  obtenerTiquetes(): Observable<Tiquete[]> {
    return this.http.get<Tiquete[]>(this.apiUrl);
  }
}


