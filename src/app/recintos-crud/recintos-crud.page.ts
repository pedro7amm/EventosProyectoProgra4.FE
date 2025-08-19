import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AlertController, IonicModule } from '@ionic/angular';
import { RecintosService } from '../services/recintos.service';
 
@Component({
  selector: 'app-recintos-crud',
  templateUrl: './recintos-crud.page.html',
  styleUrls: ['./recintos-crud.page.scss'],
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    CommonModule,
    RouterModule
  ]
})
export class RecintosCrudPage implements OnInit {
 
  recintosForm!: FormGroup;
  listaRecintos: any[] = [];
 
  constructor(
    private fb: FormBuilder,
    private recintosService: RecintosService,
    private alertController: AlertController
  ) {}
 
  ngOnInit() {
    this.recintosForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      direccion: ['', [Validators.required, Validators.minLength(2)]],
      maxCapacidad: [1, [Validators.required, Validators.min(1)]]
    });
 
    this.cargarRecintos();
  }
 
  cargarRecintos() {
    this.recintosService.obtenerRecintos().subscribe({
      next: (data) => this.listaRecintos = data,
      error: (err) => console.error('Error cargando recintos:', err)
    });
  }
 
  async registrarRecintos() {
    if (this.recintosForm.valid) {
      const formValue = this.recintosForm.value;
      this.recintosService.registrarRecintos(formValue).subscribe({
        next: async () => {
          const alert = await this.alertController.create({
            header: 'Éxito',
            message: 'Recinto registrado correctamente',
            buttons: ['OK']
          });
          await alert.present();
          this.recintosForm.reset();
          this.cargarRecintos();
        },
        error: async () => {
          const alert = await this.alertController.create({
            header: 'Error',
            message: 'No se pudo registrar el recinto',
            buttons: ['OK']
          });
          await alert.present();
        }
      });
    }
  }
 
  async editarRecinto(recinto: any) {
    const alert = await this.alertController.create({
      header: 'Editar recinto',
      inputs: [
        { name: 'nombre', type: 'text', value: recinto.nombre, placeholder: 'Nombre' },
        { name: 'direccion', type: 'text', value: recinto.direccion, placeholder: 'Dirección' },
        { name: 'maxCapacidad', type: 'number', value: recinto.maxCapacidad, placeholder: 'Capacidad máxima' },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: (data) => {
            const actualizado = {
              ...recinto,
              nombre: data.nombre,
              direccion: data.direccion,
              maxCapacidad: data.maxCapacidad,
            };
            this.recintosService.actualizarRecintos(recinto.idRecintos, actualizado).subscribe({
              next: async () => {
                const successAlert = await this.alertController.create({
                  header: 'Actualizado',
                  message: 'El recinto fue actualizado correctamente',
                  buttons: ['OK']
                });
                await successAlert.present();
                this.cargarRecintos();
              },
              error: async () => {
                const errorAlert = await this.alertController.create({
                  header: 'Error',
                  message: 'No se pudo actualizar el recinto',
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
  async eliminarRecintos(recinto: any) {
    const alert = await this.alertController.create({
      header: 'Eliminar recinto',
      message: `¿Seguro que quieres eliminar a ${recinto.nombre}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.recintosService.eliminarRecintos(recinto.idRecintos).subscribe({
              next: async () => {
                const successAlert = await this.alertController.create({
                  header: 'Eliminado',
                  message: 'Recinto eliminado correctamente',
                  buttons: ['OK']
                });
                await successAlert.present();
                this.cargarRecintos();
              },
              error: async () => {
                const errorAlert = await this.alertController.create({
                  header: 'Error',
                  message: 'No se pudo eliminar el recinto',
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
  ionViewWillEnter() {
    this.cargarRecintos();
  }
}