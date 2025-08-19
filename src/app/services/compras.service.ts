import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface Compra {
  idCompras: number;
  fechaCompra: string;
  montoTotal: number;
  catalogoMetodoPago_idCatalogoMetodoPago: number;
  usuario: number;
}

@Injectable({ providedIn: 'root' })
export class ComprasService {
  private apiUrl = `${environment.apiUrl}/compras`;

  constructor(private http: HttpClient) {}

  obtenerCompras(): Observable<Compra[]> {
    return this.http.get<Compra[]>(this.apiUrl);
  }

  registrarCompra(compra: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, compra);
  }

  actualizarCompra(id: number, compra: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, compra);
  }

  eliminarCompra(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}


