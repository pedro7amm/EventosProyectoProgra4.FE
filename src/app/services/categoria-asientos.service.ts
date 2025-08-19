import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface CategoriaAsiento {
  idCategoriaAsientos: number;
  nombreTipo: string;
  cantidad: number;
  precio: number;
  idRecintos: number;
}

@Injectable({ providedIn: 'root' })
export class CategoriaAsientosService {
  private apiUrl = `${environment.apiUrl}/categoriaAsientos`;

  constructor(private http: HttpClient) {}

  obtenerCategorias(): Observable<CategoriaAsiento[]> {
    return this.http.get<CategoriaAsiento[]>(this.apiUrl);
  }
}

