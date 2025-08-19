import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ComprasService, Compra } from '../services/compras.service';
import { ReservasService, Reserva } from '../services/reservas.service';

@Component({
  selector: 'app-historial',
  standalone: true,
  templateUrl: './historial.page.html',
  styleUrls: ['./historial.page.scss'],
  imports: [CommonModule, IonicModule, RouterModule]
})
export class HistorialPage implements OnInit {
  compras: Compra[] = [];
  reservas: Reserva[] = [];
  ahora = Date.now();
  intervalId?: any;
  yaCanceladas = new Set<number>();

  constructor(
    private comprasService: ComprasService,
    private reservasService: ReservasService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const session = localStorage.getItem('user');
    const user = session ? JSON.parse(session) : null;
    const userId = user?.idUsuarios;

    this.comprasService.obtenerCompras().subscribe(c => {
      this.compras = userId ? c.filter(x => x.usuario === userId) : c;
    });
    this.reservasService.obtenerReservas().subscribe(r => {
      this.reservas = userId ? r.filter(x => x.usuario === userId) : r;
    });
    this.intervalId = setInterval(() => {
      this.ahora = Date.now();

      (this.reservas || []).forEach(res => {
        if (res.estado === 1 && this.msRestantes(res) <= 0 && !this.yaCanceladas.has(res.idReserva)) {
          this.yaCanceladas.add(res.idReserva);
          this.reservasService.actualizarReserva(res.idReserva, { estado: 2 }).subscribe(() => {
            res.estado = 2;
            try { localStorage.removeItem('reservaDraft'); } catch {}
          });
        }
      });
    }, 1000);
  }

  irTiquetes() {
    this.router.navigate(['/tiquetes']);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  esActiva(reserva: Reserva): boolean {
    return reserva?.estado === 1 && this.msRestantes(reserva) > 0;
  }

  msRestantes(reserva: Reserva): number {
    const fin = this.parseFechaMs(reserva?.fechaHoraFinal || '');
    return fin - this.ahora;
  }

  formatearTiempo(ms: number): string {
    const total = Math.max(0, Math.floor(ms / 1000));
    const mm = Math.floor(total / 60);
    const ss = total % 60;
    return `${mm}:${ss.toString().padStart(2, '0')}`;
  }

  reanudar(reserva: Reserva) {
    const raw = localStorage.getItem('reservaDraft');
    const draft = raw ? JSON.parse(raw) : null;
    const eventoId = draft?.eventoId;
    if (this.esActiva(reserva) && eventoId) {
      this.router.navigate(['/compra', eventoId]);
    }
  }

  private parseFechaMs(s: string): number {
    if (!s) return 0;
    const hasTZ = /Z|[+-]\d{2}:\d{2}$/.test(s);
    const str = hasTZ ? s : s + 'Z';
    return new Date(str).getTime();
  }

}


