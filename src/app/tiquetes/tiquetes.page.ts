import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { TiquetesService } from '../services/tiquetes.service';
import { AsientosService } from '../services/asientos.service';
import { EventosService } from '../services/eventos.service';

@Component({
  selector: 'app-tiquetes',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicModule, RouterModule],
  templateUrl: './tiquetes.page.html',
  styleUrls: ['./tiquetes.page.scss'],
})
export class TiquetesPage implements OnInit {
  tiquetes: any[] = [];
  constructor(
    private tiquetesService: TiquetesService,
    private asientosService: AsientosService,
    private eventosService: EventosService
  ) { }

  ngOnInit() {
    const session = localStorage.getItem('user');
    const user = session ? JSON.parse(session) : null;
    const userId = user?.idUsuarios;

    this.tiquetesService.obtenerTiquetes().subscribe(tiqs => {
      const lista = Array.isArray(tiqs) ? tiqs : [];
      const propios = userId ? lista.filter((t: any) => (t.usuario ?? t.Usuario) === userId) : [];
      this.asientosService.obtenerAsientos().subscribe(as => {
        const asientos = Array.isArray(as) ? as : [];
        this.eventosService.obtenerEventos().subscribe(ev => {
          const eventos = Array.isArray(ev) ? ev : [];
          this.tiquetes = propios.map((t: any) => {
            const idAsiento = t.asientosCompras_Asientos_IdAsientos ?? t.asientosCompras_asientos_idasientos ?? t.asientos_idasientos;
            const idEvento = t.asientosCompras_Asientos_IdEvento ?? t.asientosCompras_asientos_idEvento ?? t.asientos_idEvento;
            const asiento = asientos.find(a => (a as any).idAsientos === idAsiento);
            const evento = eventos.find((e: any) => (e.idEventos ?? e.IdEventos) === (idEvento ?? (asiento as any)?.idEvento));
            return {
              id: t.idTiquetes ?? t.idTiquete ?? t.id,
              fecha: t.fechaEmision ?? t.fecha ?? t.createdAt,
              asiento: (asiento as any)?.numeroAsiento,
              evento: (evento as any)?.nombre,
              eventoFecha: (evento as any)?.fechaHora
            };
          });
        });
      });
    });
  }

}
