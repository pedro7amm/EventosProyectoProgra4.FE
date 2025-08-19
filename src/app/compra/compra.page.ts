import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule, AlertController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EventosService, Evento } from '../services/eventos.service';
import { ComprasService } from '../services/compras.service';
import { ReservasService } from '../services/reservas.service';
import { CategoriaAsientosService, CategoriaAsiento } from '../services/categoria-asientos.service';
import { UsuarioService } from '../services/usuario.service';
import { AsientosService, Asiento } from '../services/asientos.service';
import { RecintosService } from '../services/recintos.service';
import { QRCodeComponent } from 'angularx-qrcode';

@Component({
  selector: 'app-compra',
  standalone: true,
  templateUrl: './compra.page.html',
  styleUrls: ['./compra.page.scss'],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicModule, RouterModule, QRCodeComponent]
})
export class CompraPage implements OnInit {
  eventoId!: number;
  evento?: Evento;
  promotorNombre = '';
  recintoNombre = '';
  compraForm!: FormGroup;
  categorias: CategoriaAsiento[] = [];
  categoriasDisponibles: CategoriaAsiento[] = [];
  asientosDisponibles: Asiento[] = [];
  asientosSeleccionados: Asiento[] = [];
  cantidad = 1;
  categoriaSeleccionadaId?: number;
  totalCalculado = 0;
  qrData: string = '';
  mostrarQR: boolean = false;


  constructor(
    private route: ActivatedRoute,
    private eventosService: EventosService,
    private comprasService: ComprasService,
    private categoriaAsientosService: CategoriaAsientosService,
    private asientosService: AsientosService,
    private usuarioService: UsuarioService,
    private recintosService: RecintosService,
    private fb: FormBuilder,
    private alertController: AlertController,
    private reservasService: ReservasService
  ) {}

  ngOnInit(): void {
    this.eventoId = Number(this.route.snapshot.paramMap.get('id'));
    this.eventosService.obtenerEventoPorId(this.eventoId).subscribe(e => {
      this.evento = e;

      if (e?.promotor) {
        this.usuarioService.obtenerUsuarioPorId(e.promotor).subscribe(u => this.promotorNombre = `${(u as any).nombre} ${(u as any).apellido1}`);
      }
      if (e?.idRecinto) {
        this.recintosService.obtenerRecintos().subscribe(rec => {
          const recinto = (rec || []).find((r: any) => (r.idRecintos ?? r.IdRecintos) === e.idRecinto);
          this.recintoNombre = recinto?.nombre ?? '';
        });
      }
      this.actualizarEstadoFormulario();
      this.filtrarCategoriasPorEvento();
    });
    this.categoriaAsientosService.obtenerCategorias().subscribe(c => {
      this.categorias = c;
      this.filtrarCategoriasPorEvento();
    });

    this.compraForm = this.fb.group({
      fechaCompra: [new Date().toISOString(), Validators.required],
      montoTotal: [0, [Validators.required, Validators.min(1)]],
      catalogoMetodoPago_idCatalogoMetodoPago: [1, Validators.required],
    });
    this.actualizarEstadoFormulario();
  }

  onSeleccionCategoria(id: any) {
    this.categoriaSeleccionadaId = Number(id);
    this.recalcularTotal();
    this.cargarAsientosParaCategoria();
  }

  onCambiarCantidad(valor: any) {
    const cantNum = Number(valor);
    const cant = Number.isFinite(cantNum) ? cantNum : 1;
    this.cantidad = Math.max(1, Math.floor(cant));
    this.recalcularTotal();
  }

  private recalcularTotal() {
    const cat = this.categorias.find(c => c.idCategoriaAsientos === this.categoriaSeleccionadaId);
    const precio = cat?.precio ?? 0;
    const cantidad = this.asientosSeleccionados.length || this.cantidad;
    this.totalCalculado = precio * cantidad;
    this.compraForm.patchValue({ montoTotal: this.totalCalculado });
  }

  private filtrarCategoriasPorEvento() {
    if (!this.evento) return;
    const idsPermitidos = this.obtenerCategoriasDeEvento(this.evento.idEventos);
    const idRecinto = (this.evento as any).idRecinto ?? (this.evento as any).IdRecinto;
    this.categoriasDisponibles = (this.categorias || [])
      .filter(c => c.idRecintos === idRecinto)
      .filter(c => idsPermitidos.length === 0 || idsPermitidos.includes(c.idCategoriaAsientos));
  }

  private cargarAsientosParaCategoria() {
    if (!this.evento || !this.categoriaSeleccionadaId) { this.asientosDisponibles = []; return; }
    this.asientosService.obtenerAsientos().subscribe(asientos => {
      this.asientosDisponibles = (asientos || [])
        .filter(a => a.idEvento === this.eventoId && a.categoriaAsiento === this.categoriaSeleccionadaId);
    });
  }

  private claveCategoriasEvento(idEvento: number): string { return `eventoCategorias:${idEvento}`; }
  private obtenerCategoriasDeEvento(idEvento: number): number[] {
    try { const raw = localStorage.getItem(this.claveCategoriasEvento(idEvento)); return raw ? JSON.parse(raw) : []; } catch { return []; }
  }

  onSeleccionAsientos(idsSeleccionados: number[] | undefined) {
    const ids = Array.isArray(idsSeleccionados) ? idsSeleccionados : [];
    this.asientosSeleccionados = (this.asientosDisponibles || []).filter(a => ids.includes(a.idAsientos));
    this.recalcularTotal();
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

  get estaEnVenta(): boolean {
    const id = (this.evento as any)?.catalogoEstadoVenta_idCatalogoEstadoVenta ?? (this.evento as any)?.CatalogoEstadoVenta_idCatalogoEstadoVenta;
    return id === 2;
  }

  get metodoPago(): number {
    return Number(this.compraForm?.get('catalogoMetodoPago_idCatalogoMetodoPago')?.value || 0);
  }

  private actualizarEstadoFormulario(): void {
    if (!this.compraForm) return;
    if (this.estaEnVenta) {
      this.compraForm.enable({ emitEvent: false });
    } else {
      this.compraForm.disable({ emitEvent: false });
    }
  }

  

  async crearCompra() {
    if (!this.compraForm.valid) return;
    const session = localStorage.getItem('user');
    const user = session ? JSON.parse(session) : null;
    if (!user?.idUsuarios) {
      const err = await this.alertController.create({ header: 'Sesión requerida', message: 'Inicia sesión para comprar', buttons: ['OK'] });
      await err.present();
      return;
    }
    const payload = { ...this.compraForm.value, usuario: user.idUsuarios };
    this.comprasService.registrarCompra(payload).subscribe({
      next: async () => {
        const ok = await this.alertController.create({ header: 'Compra creada', message: 'Se registró la compra', buttons: ['OK'] });
        await ok.present();
        this.qrData = JSON.stringify({
          usuario: `${user.nombre} ${user.apellido1}`,
          email: user.email,
          evento: this.evento?.nombre,
          fecha: new Date().toLocaleString(),
          total: this.totalCalculado
        });
        this.mostrarQR = true;

      },
      error: async () => {
        const err = await this.alertController.create({ header: 'Error', message: 'No se pudo crear la compra', buttons: ['OK'] });
        await err.present();
      }
    });
  }

  async crearReserva() {
    const session = localStorage.getItem('user');
    const user = session ? JSON.parse(session) : null;
    if (!user?.idUsuarios) {
      const err = await this.alertController.create({ header: 'Sesión requerida', message: 'Inicia sesión para reservar', buttons: ['OK'] });
      await err.present();
      return;
    }
    const ahora = new Date();
    const fin = new Date(ahora.getTime() + 15 * 60000);
    const payload = {
      fechaHoraInicio: ahora.toISOString(),
      fechaHoraFinal: fin.toISOString(),
      estado: 1, 
      usuario: user.idUsuarios
    };
    this.reservasService.registrarReserva(payload).subscribe({
      next: async () => {
        localStorage.setItem('reservaDraft', JSON.stringify({ eventoId: this.eventoId, categoriaSeleccionadaId: this.categoriaSeleccionadaId, asientosSeleccionadosIds: this.asientosSeleccionados.map(a => a.idAsientos), metodoPago: this.compraForm.get('catalogoMetodoPago_idCatalogoMetodoPago')?.value }));
        const alert = await this.alertController.create({ header: 'Reserva creada', message: 'Tienes 15 minutos para completar la compra', buttons: [
          {
            text: 'Ir a historial',
            handler: () => { location.href = '/historial'; }
          },
          { text: 'OK' }
        ] });
        await alert.present();
      },
      error: async () => {
        await this.alertController.create({ header: 'Error', message: 'No se pudo crear la reserva', buttons: ['OK'] }).then(a => a.present());
      }
    });
  }
}


