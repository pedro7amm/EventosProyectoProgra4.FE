import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertController, IonicModule } from '@ionic/angular';
import { UsuarioService } from '../services/usuario.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-registrarse',
  standalone: true,
  templateUrl: './registrarse.page.html',
  styleUrls: ['./registrarse.page.scss'],
  imports: [CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    RouterModule]
})
export class RegistrarsePage implements OnInit {

  usuarioForm!: FormGroup;
  constructor(private fb: FormBuilder, private usuarioService: UsuarioService, private alertController: AlertController, private router: Router) {
  }

  ngOnInit() {
    this.usuarioForm = this.fb.group({
      correoElectronico: ['', [Validators.required, Validators.email]],
      contrasenna: ['', [Validators.required, Validators.minLength(8)]],
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      apellido1: ['', [Validators.required, Validators.minLength(2)]],
      apellido2: ['', [Validators.required, Validators.minLength(2)]],
      fechaRegistro: [new Date().toISOString(), Validators.required],
      tipoUser: [3]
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
          this.router.navigate(['/login']);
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
}

