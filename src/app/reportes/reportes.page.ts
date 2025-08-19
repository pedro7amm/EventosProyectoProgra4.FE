import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertController, IonicModule, ModalController } from '@ionic/angular';
import { ReportesService } from '../services/reportes.service';
import { EventosService } from '../services/eventos.service';
import { RecintosService } from '../services/recintos.service';
import { ComprasService, Compra } from '../services/compras.service';

import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-reportes',
  standalone: true,
  templateUrl: './reportes.page.html',
  styleUrls: ['./reportes.page.scss'],
  imports: [FormsModule,
    ReactiveFormsModule,
    IonicModule,
    CommonModule,
    RouterModule]
})
export class ReportesPage implements OnInit {
  reportes: Array<{ evento: string; fechaHora?: string; recinto?: string; tiquetes: number; ingresos: number }> = [];
  

  constructor(
    private reportesService: ReportesService,
    private comprasService: ComprasService,
    private eventosService: EventosService,
    private recintosService: RecintosService
  ) {}

  ngOnInit() {
    this.cargarReportes();
  }

  cargarReportes() {
    this.reportesService.getReporteEventos().subscribe(reporteData => {
      const base = (reporteData || []).map((r: any) => ({
        idEventos: r.idEventos ?? r.IdEventos ?? r.ideventos,
        nombreEvento: r.nombreEvento ?? r.NombreEvento ?? r.evento ?? r.nombre,
        tiquetes: Number(r.tiquetesVendidos ?? r.totalTiquetesVendidos ?? 0),
        ingresos: Number(r.ingresosTotales ?? r.ingresos ?? 0)
      }));


      const agrupado = new Map<number, { idEventos: number; nombreEvento: string; tiquetes: number; ingresos: number }>();
      base.forEach(x => {
        if (!x.idEventos) return;
        const prev = agrupado.get(x.idEventos);
        if (prev) {
          prev.tiquetes += x.tiquetes;
          prev.ingresos += x.ingresos;
        } else {
          agrupado.set(x.idEventos, { ...x });
        }
      });


      this.eventosService.obtenerEventos().subscribe(eventos => {
        this.recintosService.obtenerRecintos().subscribe(recintos => {
          const idRecintoANombre: Record<number, string> = {};
          (recintos || []).forEach((r: any) => {
            const id = r.idRecintos ?? r.IdRecintos; if (id != null) idRecintoANombre[id] = r.nombre;
          });
          this.reportes = Array.from(agrupado.values()).map(x => {
            const ev = (eventos || []).find((e: any) => (e.idEventos ?? e.IdEventos) === x.idEventos);
            const fechaHora = ev?.fechaHora;
            const recintoId = ev?.idRecinto;
            const recinto = (recintoId != null) ? (idRecintoANombre[Number(recintoId)] || '') : '';
            return { evento: x.nombreEvento, fechaHora, recinto, tiquetes: x.tiquetes, ingresos: x.ingresos };
          });
        });
      });
    });
  }

  descargarExcel() {
    const rows = [
      ['Evento', 'Fecha', 'Recinto', 'Tiquetes vendidos', 'Ingresos'],
      ...this.reportes.map(r => [r.evento, r.fechaHora || '', r.recinto || '', r.tiquetes, r.ingresos])
    ];
    const csv = rows.map(cols => cols.map(v => `"${(v ?? '').toString().replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reporte_eventos.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  descargarPDF() {
    const printContents = `
      <html>
      <head><title>Reporte de Eventos</title>
      <style>
        table { width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 12px; }
        th, td { border: 1px solid #ccc; padding: 6px; text-align: center; }
        th { background: #f0f0f0; }
      </style>
      </head>
      <body>
      <h3>Reporte de Eventos</h3>
      <table>
        <thead>
          <tr>
            <th>Evento</th><th>Fecha</th><th>Recinto</th><th>Tiquetes vendidos</th><th>Ingresos</th>
          </tr>
        </thead>
        <tbody>
          ${this.reportes.map(r => `
            <tr>
              <td>${r.evento || ''}</td>
              <td>${r.fechaHora || ''}</td>
              <td>${r.recinto || ''}</td>
              <td>${r.tiquetes || ''}</td>
              <td>${r.ingresos || ''}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      </body></html>`;
    const w = window.open('', '_blank');
    if (!w) return;
    w.document.open();
    w.document.write(printContents);
    w.document.close();
    w.focus();
    w.print();
  }

}
