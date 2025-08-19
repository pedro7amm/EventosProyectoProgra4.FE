import { Component, OnInit } from '@angular/core';
import { AlertController, IonicModule } from '@ionic/angular';
import { EventosService, Evento } from '../services/eventos.service';
import { RecintosService } from '../services/recintos.service';
import { UsuarioService } from '../services/usuario.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-eventos',
  standalone: true,
  templateUrl: './eventos.page.html',
  styleUrls: ['./eventos.page.scss'],
  imports: [IonicModule, CommonModule]
})
export class EventosPage implements OnInit {

  eventos: Evento[] = [];
  promotorIdANombre: Record<number, string> = {};
  recintoIdANombre: Record<number, string> = {};

  constructor(private eventosService: EventosService, private router: Router, private usuarioService: UsuarioService, private recintosService: RecintosService) { }

  ngOnInit() {
    this.cargarEventos();
  }

  cargarEventos() {
    this.eventosService.obtenerEventos().subscribe(data => {
      this.eventos = data;
      const ids = Array.from(new Set((data || []).map(e => e.promotor).filter(id => !!id)));
      ids.forEach(id => {
        if (this.promotorIdANombre[id]) return;
        this.usuarioService.obtenerUsuarioPorId(id).subscribe(u => {
          const nombre = `${(u as any).nombre} ${(u as any).apellido1}`.trim();
          this.promotorIdANombre[id] = nombre;
        });
      });

      this.recintosService.obtenerRecintos().subscribe(recintos => {
        this.recintoIdANombre = {};
        (recintos || []).forEach((r: any) => {
          const id = (r as any).idRecintos ?? (r as any).IdRecintos;
          if (id != null) {
            this.recintoIdANombre[id] = r.nombre;
          }
        });
      });
    }, error => {
      console.error('Error al cargar eventos', error);
    });
  }

  nombreEstadoVenta(id?: number): string {
    switch (id) {
      case 1: return 'No iniciado';
      case 2: return 'En venta';
      case 3: return 'Terminado';
      case 4: return 'Cancelado';
      default: return id ? `Estado ${id}` : '';
    }
  }

  irACompra(evento: Evento) {
    this.router.navigate(['/compra', evento.idEventos]);
  }

}
