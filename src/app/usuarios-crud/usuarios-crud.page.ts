import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertController, IonicModule, ModalController } from '@ionic/angular';
import { UsuarioService } from '../services/usuario.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';


@Component({
  selector: 'app-usuarios-crud',
  standalone: true,
  templateUrl: './usuarios-crud.page.html',
  styleUrls: ['./usuarios-crud.page.scss'],
  imports: [FormsModule,
    ReactiveFormsModule,
    IonicModule,
    CommonModule,
    RouterModule]
})
export class UsuariosCrudPage implements OnInit {

  usuarioForm!: FormGroup;
  listaUsuarios: any[] = [];

  constructor(private fb: FormBuilder, 
    private usuarioService: UsuarioService, 
    private alertController: AlertController) {
  }

  ngOnInit() {
    this.usuarioForm = this.fb.group({
      correoElectronico: ['', [Validators.required, Validators.email]],
      contrasenna: ['', [Validators.required, Validators.minLength(8)]],
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      apellido1: ['', [Validators.required, Validators.minLength(2)]],
      apellido2: ['', [Validators.required, Validators.minLength(2)]],
      fechaRegistro: [new Date().toISOString(), Validators.required],
      tipoUser: [null, [Validators.required, Validators.min(1)]]
    });

    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.usuarioService.obtenerUsuario().subscribe({
      next: (data) => {
        this.listaUsuarios = data;
        console.log(this.listaUsuarios);
      },
      error: (err) => {
        console.error('Error cargando usuarios:', err);
      }
    });
  }

  async registrarUsuario() {
    if (this.usuarioForm.valid) {

      const formValue = this.usuarioForm.value;

      const nuevoUsuario = {

        correoElectronico: formValue.correoElectronico,
        contrasennaHash: formValue.contrasenna,
        nombre: formValue.nombre,
        apellido1: formValue.apellido1,
        apellido2: formValue.apellido2,
        fechaDeRegistro: formValue.fechaRegistro,
        catalogoTipoUsuario_idCatalogoTipoUsuario: formValue.tipoUser
      };

      this.usuarioService.registrarUsuario(nuevoUsuario).subscribe(
        async (response) => {
          console.log("Usuario registrado correctamente", response);
          const alert = await this.alertController.create({
            header: 'Usuario registrado',
            message: 'El usuario se ha registrado correctamente',
            buttons: ['OK']
          });
          await alert.present();
          await alert.onDidDismiss();
          this.usuarioForm.reset();
          this.cargarUsuarios();
        },
        async (error) => {
          console.log("Error al registrar usuario", error);
          console.log("Detalle:", error.error);
          const alert = await this.alertController.create({
            header: 'Error al registrar usuario',
            message: 'El usuario no se ha registrado correctamente',
            buttons: ['OK']
          });
          await alert.present();
        }
      );
    } else {
      const alert = await this.alertController.create({
        header: 'Formulario inválido',
        message: 'Por favor, complete todos los campos del formulario',
        buttons: ['OK']
      });
      await alert.present();
    }
  }

  async editarUsuario(user: any) {
    const alert = await this.alertController.create({
      header: 'Editar Usuario',
      inputs: [
        { name: 'correoElectronico', type: 'email', value: user.correoElectronico, placeholder: 'Correo' },
        { name: 'contrasennaHash', type: 'text', value: user.contrasennaHash, placeholder: 'Contraseña' },
        { name: 'nombre', type: 'text', value: user.nombre, placeholder: 'Nombre' },
        { name: 'apellido1', type: 'text', value: user.apellido1, placeholder: 'Apellido 1' },
        { name: 'apellido2', type: 'text', value: user.apellido2, placeholder: 'Apellido 2' },
        { name: 'catalogoTipoUsuario_idCatalogoTipoUsuario', type: 'number', value: user.catalogoTipoUsuario_idCatalogoTipoUsuario, placeholder: 'Tipo de usuario' }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: (data) => {
            const actualizado = {
              ...user,
              correoElectronico: data.correoElectronico,
              contrasennaHash: data.contrasennaHash,
              nombre: data.nombre,
              apellido1: data.apellido1,
              apellido2: data.apellido2,
              catalogoTipoUsuario_idCatalogoTipoUsuario: Number(data.catalogoTipoUsuario_idCatalogoTipoUsuario)
            };
  
            this.usuarioService.actualizarUsuario(user.idUsuarios, actualizado).subscribe({
              next: async () => {
                const successAlert = await this.alertController.create({
                  header: 'Actualizado',
                  message: 'El usuario fue actualizado correctamente',
                  buttons: ['OK']
                });
                await successAlert.present();
                this.cargarUsuarios();
              },
              error: async (err) => {
                const errorAlert = await this.alertController.create({
                  header: 'Error',
                  message: 'No se pudo actualizar el usuario',
                  buttons: ['OK']
                });
                await errorAlert.present();
                console.error(err);
              }
            });
          }
        }
      ]
    });
  
    await alert.present();
  }
  
  async eliminarUsuario(user: any) {
    const alert = await this.alertController.create({
      header: 'Eliminar Usuario',
      message: `¿Seguro que quieres eliminar a ${user.nombre}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.usuarioService.eliminarUsuario(user.idUsuarios).subscribe({
              next: async () => {
                const successAlert = await this.alertController.create({
                  header: 'Eliminado',
                  message: 'Usuario eliminado correctamente',
                  buttons: ['OK']
                });
                await successAlert.present();
                this.cargarUsuarios();
              },
              error: async (err) => {
                const errorAlert = await this.alertController.create({
                  header: 'Error',
                  message: 'No se pudo eliminar el usuario',
                  buttons: ['OK']
                });
                await errorAlert.present();
                console.error(err);
              }
            });
          }
        }
      ]
    });
  
    await alert.present();
  }
  
}
