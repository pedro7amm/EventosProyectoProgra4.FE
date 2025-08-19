import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface AsientoCompra {
  asientos_idasientos: number;
  asientos_idEvento: number;
  compras_idCompras: number;
}

@Injectable({ providedIn: 'root' })
export class AsientosComprasService {
  private apiUrl = `${environment.apiUrl}/asientosCompras`;

  constructor(private http: HttpClient) {}

  obtenerAsientosCompras(): Observable<AsientoCompra[]> {
    return this.http.get<AsientoCompra[]>(this.apiUrl);
  }
}
