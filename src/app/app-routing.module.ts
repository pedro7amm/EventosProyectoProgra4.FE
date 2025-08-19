import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'usuarios-crud',
    loadChildren: () => import('./usuarios-crud/usuarios-crud.module').then( m => m.UsuariosCrudPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'registrarse',
    loadChildren: () => import('./registrarse/registrarse.module').then( m => m.RegistrarsePageModule)
  },
  {
    path: 'eventos',
    loadChildren: () => import('./eventos/eventos.module').then( m => m.EventosPageModule)
  },
  {
    path: 'reportes',
    loadChildren: () => import('./reportes/reportes.module').then( m => m.ReportesPageModule)
  },
  {
    path: 'eventos-crud',
    loadChildren: () => import('./eventos-crud/eventos-crud.module').then( m => m.EventosCrudPageModule)
  },
  {
    path: 'perfil',
    loadChildren: () => import('./perfil/perfil.module').then( m => m.PerfilPageModule)
  },
  {
    path: 'compra/:id',
    loadChildren: () => import('./compra/compra.module').then( m => m.CompraPageModule)
  },
  {
    path: 'historial',
    loadChildren: () => import('./historial/historial.module').then( m => m.HistorialPageModule)
  },
  {
    path: 'tiquetes',
    loadChildren: () => import('./tiquetes/tiquetes.module').then( m => m.TiquetesPageModule)
  },
  {
    path: 'recintos-crud',
    loadChildren: () => import('./recintos-crud/recintos-crud.module').then( m => m.RecintosCrudPageModule)
  },  {
    path: 'asientos-crud',
    loadChildren: () => import('./asientos-crud/asientos-crud.module').then( m => m.AsientosCrudPageModule)
  },

  

  
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
