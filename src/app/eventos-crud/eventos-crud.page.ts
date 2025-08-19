import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertController, IonicModule } from '@ionic/angular';
import { EventosService } from '../services/eventos.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RecintosService } from '../services/recintos.service';
@Component({
  selector: 'app-eventos-crud',
  standalone: true,
  templateUrl: './eventos-crud.page.html',
  styleUrls: ['./eventos-crud.page.scss'],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    CommonModule,
    RouterModule
  ]
})
export class EventosCrudPage implements OnInit {
 
  eventoForm!: FormGroup;
  listaEventos: any[] = [];
  listaFiltrada: any[] = [];
  listaRecintos: any[] = [];
  recintoIdANombre: Record<number, string> = {};
 
  filtroFecha: string | null = null;
  filtroRecinto: number | null = null;
  filtroPromotor: number | null = null;
 
  constructor(
    private fb: FormBuilder,
    private eventosService: EventosService,
    private recintosService: RecintosService,
    private alertController: AlertController
  ) {}
 
  ngOnInit() {
    this.ionViewWillEnter();
    this.cargarRecintos();
    this.cargarEventos();
    this.eventoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(45)]],
      descripcion: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(45)]],
      fechaHora: ['', Validators.required],
      fechaDeVenta: ['', Validators.required],
      idRecinto: [null, Validators.required],
      aforo: [{value: 1, disabled: true}, [Validators.required, Validators.min(1)]],
      promotor: [1, Validators.required],
      url: ['assets/img/', [
        Validators.required,
        Validators.pattern(/^(assets\/img\/).+\.(jpg|jpeg|png|gif|webp|svg)$/i)
      ]],
      categoriasSeleccionadas: [[]]
    });
  }
  cargarRecintos() {
    this.recintosService.obtenerRecintos().subscribe({
      next: (data) => {
        this.listaRecintos = data;
        this.recintoIdANombre = {};
        (data || []).forEach((r: any) => {
          const id = (r.idRecintos ?? r.IdRecintos);
          if (id != null) this.recintoIdANombre[id] = r.nombre;
        });
      },
      error: (err) => console.error('Error cargando recintos:', err)
    });
  }
  cargarEventos() {
    this.eventosService.obtenerEventos().subscribe({
      next: (data) => {
        this.listaEventos = data;
        this.listaFiltrada = [...data];
      },
      error: (err) => console.error('Error cargando eventos:', err)
    });
  }
  onRecintoChange(event: any) {
    const recintoId = event.detail.value;
    const recinto = this.listaRecintos.find(r => r.idRecintos === recintoId);
    if (recinto) {
      this.eventoForm.patchValue({ aforo: recinto.maxCapacidad });
    }
  }
  async registrarEvento() {
    if (this.eventoForm.valid) {
      const valorForm = this.eventoForm.getRawValue();
 
      const fechaEvento = new Date(valorForm.fechaHora);
      const fechaActual = new Date();
      if (fechaEvento < fechaActual) {
        const alert = await this.alertController.create({
          header: 'Fecha inválida',
          message: 'No se puede registrar un evento en el pasado',
          buttons: ['OK']
        });
        await alert.present();
        return;
      }
 
      const nuevoEvento = {
        nombre: valorForm.nombre,
        descripcion: valorForm.descripcion,
        fechaHora: valorForm.fechaHora,
        idRecinto: valorForm.idRecinto,
        aforo: valorForm.aforo,
        fechaDeVenta: valorForm.fechaDeVenta,
        CatalogoEstadoVenta_idCatalogoEstadoVenta: 1,
        promotor: valorForm.promotor,
        url: (valorForm.url || '').trim()
      };
 
      this.eventosService.registrarEventos(nuevoEvento).subscribe({
        next: async (resultado) => {
          if (resultado === true) {
            const alert = await this.alertController.create({
              header: 'Éxito',
              message: 'Evento registrado correctamente',
              buttons: ['OK']
            });
            await alert.present();
            this.eventoForm.reset();
            this.cargarEventos();
          } else {
            const alert = await this.alertController.create({
              header: 'Error',
              message: 'No se pudo registrar el evento (respuesta inválida del servidor)',
              buttons: ['OK']
            });
            await alert.present();
          }
        },
        error: async (err) => {
          console.error(err);
          const alert = await this.alertController.create({
            header: 'Error',
            message: 'No se pudo registrar el evento',
            buttons: ['OK']
          });
          await alert.present();
        }
      });
    }
  }
  async editarEvento(evento: any) {
    const alert = await this.alertController.create({
      header: 'Editar Evento',
      inputs: [
        { name: 'nombre', type: 'text', value: evento.nombre, placeholder: 'Nombre' },
        { name: 'descripcion', type: 'text', value: evento.descripcion, placeholder: 'Descripción' },
        { name: 'fechaHora', type: 'datetime-local', value: evento.fechaHora, placeholder: 'Fecha y hora' },
        { name: 'fechaDeVenta', type: 'date', value: (evento.fechaDeVenta || '').slice(0,10), placeholder: 'Fecha de venta' },
        { name: 'idRecinto', type: 'number', value: evento.idRecinto, placeholder: 'Recinto (ID)' },
        { name: 'aforo', type: 'number', value: evento.aforo, placeholder: 'Aforo' },
        { name: 'promotor', type: 'number', value: evento.promotor, placeholder: 'Promotor' },
        { name: 'url', type: 'text', value: (evento.url ?? evento.Url ?? ''), placeholder: 'assets/img/mi-imagen.jpg' }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: (data) => {
            const actualizado = {
              ...evento,
              nombre: data.nombre,
              descripcion: data.descripcion,
              fechaHora: data.fechaHora,
              fechaDeVenta: data.fechaDeVenta,
              idRecinto: Number(data.idRecinto),
              aforo: Number(data.aforo),
              promotor: Number(data.promotor),
              url: (data.url || '').trim()
            };
 
            this.eventosService.actualizarEventos(evento.idEventos, actualizado).subscribe({
              next: async () => {
                const successAlert = await this.alertController.create({
                  header: 'Actualizado',
                  message: 'Evento actualizado correctamente',
                  buttons: ['OK']
                });
                await successAlert.present();
                this.cargarEventos();
              },
              error: async (err) => {
                console.error(err);
                const errorAlert = await this.alertController.create({
                  header: 'Error',
                  message: 'No se pudo actualizar el evento',
                  buttons: ['OK']
                });
                await errorAlert.present();
              }
            });
          }
        }
      ]
    });
 
    await alert.present();
  }
  async eliminarEvento(evento: any) {
    const alert = await this.alertController.create({
      header: 'Eliminar Evento',
      message: `¿Seguro que quieres eliminar el evento "${evento.nombre}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.eventosService.eliminarEventos(evento.idEventos).subscribe({
              next: async () => {
                const successAlert = await this.alertController.create({
                  header: 'Eliminado',
                  message: 'Evento eliminado correctamente',
                  buttons: ['OK']
                });
                await successAlert.present();
                this.cargarEventos();
              },
              error: async (err) => {
                console.error(err);
                const errorAlert = await this.alertController.create({
                  header: 'Error',
                  message: 'No se pudo eliminar el evento',
                  buttons: ['OK']
                });
                await errorAlert.present();
              }
            });
          }
        }
      ]
    });
 
    await alert.present();
  }
  aplicarFiltros() {
    this.listaFiltrada = this.listaEventos.filter(evento => {
      let coincide = true;
 
      if (this.filtroFecha) {
        const fechaEvento = new Date(evento.fechaHora).toDateString();
        const filtro = new Date(this.filtroFecha).toDateString();
        coincide = coincide && (fechaEvento === filtro);
      }
 
      if (this.filtroRecinto) {
        coincide = coincide && (evento.idRecinto === this.filtroRecinto);
      }
 
      if (this.filtroPromotor) {
        coincide = coincide && (evento.promotor === this.filtroPromotor);
      }
 
      return coincide;
    });
  }
 
  ionViewWillEnter() {
    this.cargarRecintos();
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
 
}