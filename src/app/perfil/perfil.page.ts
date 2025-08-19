import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertController, IonicModule, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { UsuarioService } from '../services/usuario.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [FormsModule,
    ReactiveFormsModule,
    IonicModule,
    CommonModule,
    RouterModule]
})
export class PerfilPage implements OnInit {
  perfilForm!: FormGroup;
  userId!: number;
  private usuarioCargado: any;

  constructor(private fb: FormBuilder, private usuarioService: UsuarioService, private alertController: AlertController, private router: Router) { }

  ngOnInit() {
    const session = localStorage.getItem('user');
    const user = session ? JSON.parse(session) : null;
    this.userId = user?.idUsuarios;
    

    this.perfilForm = this.fb.group({
      correoElectronico: ['', [Validators.required, Validators.email]],
      contrasennaHash: ['', [Validators.required, Validators.minLength(5)]],
      nombre: ['', [Validators.required]],
      apellido1: ['', [Validators.required]],
      apellido2: ['', [Validators.required]],
      catalogoTipoUsuario_idCatalogoTipoUsuario: [user?.catalogoTipoUsuario_idCatalogoTipoUsuario || 3]
    });

    this.cargarUsuario();
  }

  ionViewWillEnter() {
    this.cargarUsuario();
  }

  private cargarUsuario() {
    if (!this.userId) return;
    this.usuarioService.obtenerUsuarioPorId(this.userId).subscribe(u => {
      this.usuarioCargado = u;
      this.perfilForm.patchValue(u as any);
    });
  }

  async guardar() {
    if (!this.perfilForm.valid || !this.userId) return;
    const payload = {
      ...(this.usuarioCargado || {}),
      idUsuarios: this.userId,
      correoElectronico: this.perfilForm.value.correoElectronico,
      contrasennaHash: this.perfilForm.value.contrasennaHash,
      nombre: this.perfilForm.value.nombre,
      apellido1: this.perfilForm.value.apellido1,
      apellido2: this.perfilForm.value.apellido2,
      catalogoTipoUsuario_idCatalogoTipoUsuario: this.perfilForm.value.catalogoTipoUsuario_idCatalogoTipoUsuario,
      fechaDeRegistro: this.usuarioCargado?.fechaDeRegistro || new Date().toISOString()
    };

    this.usuarioService.actualizarUsuario(this.userId, payload).subscribe({
      next: async () => {
        const ok = await this.alertController.create({ header: 'Guardado', message: 'Perfil actualizado', buttons: ['OK'] });
        await ok.present();
        const updatedLocal = {
          ...(JSON.parse(localStorage.getItem('user') || '{}')),
          ...payload
        };
        localStorage.setItem('user', JSON.stringify(updatedLocal));
        this.cargarUsuario();
      },
      error: async () => {
        const err = await this.alertController.create({ header: 'Error', message: 'No se pudo actualizar', buttons: ['OK'] });
        await err.present();
      }
    });
  }

  irHistorial() {
    this.router.navigate(['/historial']);
  }

  irTiquetes() {
    this.router.navigate(['/tiquetes']);
  }
}
