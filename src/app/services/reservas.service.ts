import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface Reserva {
  idReserva: number;
  fechaHoraInicio: string;
  fechaHoraFinal: string;
  estado: number;
  usuario: number;
}

@Injectable({ providedIn: 'root' })
export class ReservasService {
  private apiUrl = `${environment.apiUrl}/reservas`;

  constructor(private http: HttpClient) {}

  obtenerReservas(): Observable<Reserva[]> {
    return this.http.get<Reserva[]>(this.apiUrl);
  }

  registrarReserva(reserva: Omit<Reserva, 'idReserva'>): Observable<any> {
    return this.http.post<any>(this.apiUrl, reserva);
  }

  actualizarReserva(id: number, reserva: Partial<Reserva>): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, reserva);
  }
}


