import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AlertController, IonicModule } from '@ionic/angular';
import { AsientosService, Asiento } from '../services/asientos.service';
import { RecintosService } from '../services/recintos.service';
import { EventosService } from '../services/eventos.service';
import { CategoriaAsientosService, CategoriaAsiento } from '../services/categoria-asientos.service';

@Component({
  selector: 'app-asientos-crud',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    CommonModule,
    RouterModule
  ]
  ,
  templateUrl: './asientos-crud.page.html',
  styleUrls: ['./asientos-crud.page.scss'],
})
export class AsientosCrudPage implements OnInit {

  asientosForm!: FormGroup;
  listaAsientos: Asiento[] = [];
  recintos: any[] = [];
  eventos: any[] = [];
  categorias: CategoriaAsiento[] = [];

  constructor(
    private fb: FormBuilder,
    private asientosService: AsientosService,
    private recintosService: RecintosService,
    private eventosService: EventosService,
    private categoriaAsientosService: CategoriaAsientosService,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.asientosForm = this.fb.group({
      numeroAsiento: ['', [Validators.required, Validators.minLength(1)]],
      idEvento: [null, [Validators.required, Validators.min(1)]],
      recinto: [null, [Validators.required, Validators.min(1)]],
      categoriaAsiento: [null, [Validators.required, Validators.min(1)]],
      catalogoEstadoAsiento_idCatalogoEstadoAsiento: [1, [Validators.required, Validators.min(1)]]
    });

    this.cargarAsientos();
    this.recintosService.obtenerRecintos().subscribe(r => this.recintos = r || []);
    this.eventosService.obtenerEventos().subscribe(e => this.eventos = e || []);
    this.categoriaAsientosService.obtenerCategorias().subscribe(c => this.categorias = c || []);
  }

  cargarAsientos() {
    this.asientosService.obtenerAsientos().subscribe({
      next: (data) => this.listaAsientos = data || [],
      error: (err) => console.error('Error cargando asientos:', err)
    });
  }

  async registrarAsiento() {
    if (!this.asientosForm.valid) return;
    const payload = this.asientosForm.value as Omit<Asiento, 'idAsientos'>;
    this.asientosService.registrarAsiento(payload).subscribe({
      next: async () => {
        const ok = await this.alertController.create({ header: 'Éxito', message: 'Asiento registrado', buttons: ['OK'] });
        await ok.present();
        this.asientosForm.reset();
        this.cargarAsientos();
      },
      error: async (err) => {
        console.error(err);
        const er = await this.alertController.create({ header: 'Error', message: 'No se pudo registrar el asiento', buttons: ['OK'] });
        await er.present();
      }
    });
  }

  async editarAsiento(asiento: Asiento) {
    const alert = await this.alertController.create({
      header: 'Editar Asiento',
      inputs: [
        { name: 'numeroAsiento', type: 'text', value: asiento.numeroAsiento, placeholder: 'Número' },
        { name: 'idEvento', type: 'number', value: asiento.idEvento, placeholder: 'Evento (ID)' },
        { name: 'recinto', type: 'number', value: asiento.recinto, placeholder: 'Recinto (ID)' },
        { name: 'categoriaAsiento', type: 'number', value: asiento.categoriaAsiento, placeholder: 'Categoría (ID)' },
        { name: 'catalogoEstadoAsiento_idCatalogoEstadoAsiento', type: 'number', value: asiento.catalogoEstadoAsiento_idCatalogoEstadoAsiento, placeholder: 'Estado (ID)' },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: (data) => {
            const actualizado: Asiento = { ...asiento, ...data };
            this.asientosService.actualizarAsiento(asiento.idAsientos, actualizado).subscribe({
              next: async () => {
                const ok = await this.alertController.create({ header: 'Actualizado', message: 'Asiento actualizado', buttons: ['OK'] });
                await ok.present();
                this.cargarAsientos();
              },
              error: async () => {
                const er = await this.alertController.create({ header: 'Error', message: 'No se pudo actualizar el asiento', buttons: ['OK'] });
                await er.present();
              }
            });
          }
        }
      ]
    });
    await alert.present();
  }

  async eliminarAsiento(asiento: Asiento) {
    const alert = await this.alertController.create({
      header: 'Eliminar Asiento',
      message: `¿Seguro que deseas eliminar el asiento ${asiento.numeroAsiento}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.asientosService.eliminarAsiento(asiento.idAsientos).subscribe(async () => {
              const ok = await this.alertController.create({ header: 'Eliminado', message: 'Asiento eliminado', buttons: ['OK'] });
              await ok.present();
              this.cargarAsientos();
            });
          }
        }
      ]
    });
    await alert.present();
  }
}
