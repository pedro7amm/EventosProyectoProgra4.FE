import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
 
interface Recintos {
  nombre: string;
  direccion: string;
  maxCapacidad: number;
}
 
@Injectable({
  providedIn: 'root'
})
export class RecintosService {
  private apiUrl = `${environment.apiUrl}/recintos`;
 
  constructor(private http: HttpClient) { }
 
  obtenerRecintos():Observable<Recintos[]>{
    return this.http.get<Recintos[]> (this.apiUrl);
  }
 
  registrarRecintos(recintos: any):Observable<any>{
    return this.http.post<any>(this.apiUrl, recintos);
  }
 
  actualizarRecintos(id: number, recintos: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, recintos);
  }
 
  eliminarRecintos(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  obtenerRecintosPorId(id: number): Observable<Recintos> {
    return this.http.get<Recintos>(`${this.apiUrl}/${id}`);
  }
}