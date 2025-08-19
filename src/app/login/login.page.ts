import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertController, IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import {RouterModule, Router} from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [FormsModule, 
    ReactiveFormsModule, 
    IonicModule, 
    CommonModule,
  RouterModule]
})
export class LoginPage{

  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService : AuthService,
    private router: Router,
    private alertController: AlertController
  ) {

    this.loginForm = this.fb.group({
      correoElectronico: ['', [Validators.required, Validators.email]],
      contrasenna: ['', Validators.required]
    });
   }

  async onLogin() {
    if (!this.loginForm.valid) return;
    const creds = {
      correoElectronico: this.loginForm.value.correoElectronico,
      contrasenna: this.loginForm.value.contrasenna
    };
    this.authService.login(creds).subscribe({
      next: async (user) => {
        localStorage.setItem('user', JSON.stringify(user));
        const ok = await this.alertController.create({ header: 'Bienvenido', message: 'Inicio de sesión exitoso', buttons: ['OK'] });
        await ok.present();
        this.router.navigate(['/eventos']);
      },
      error: async (err) => {
        const al = await this.alertController.create({ header: 'Error', message: 'Credenciales inválidas', buttons: ['OK'] });
        await al.present();
        console.error(err);
      }
    });
  }

}
