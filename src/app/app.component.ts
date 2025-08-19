import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(private router: Router) {}

  private getCurrentUser(): any | null {
    try {
      const raw = localStorage.getItem('user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  get isLoggedIn(): boolean {
    return !!this.getCurrentUser();
  }

  get userRoleId(): number {
    const user = this.getCurrentUser();
    return user?.catalogoTipoUsuario_idCatalogoTipoUsuario ?? 0;
  }

  get appPages(): Array<{ title: string; url: string; icon: string }>{

    const role = this.userRoleId;
    const common = [
      { title: 'Eventos', url: '/eventos', icon: 'calendar' },
      { title: 'Perfil', url: '/perfil', icon: 'person-circle' },
      { title: 'Historial', url: '/historial', icon: 'time' }
    ];

    if (role === 1) {
      return [
        ...common,
        { title: 'Usuarios (CRUD)', url: '/usuarios-crud', icon: 'people' },
        { title: 'Eventos (CRUD)', url: '/eventos-crud', icon: 'create' },
        { title: 'Recintos (CRUD)', url: '/recintos-crud', icon: 'home' },
        { title: 'Asientos (CRUD)', url: '/asientos-crud', icon: 'grid' },
        { title: 'Reportes', url: '/reportes', icon: 'bar-chart' }
      ];
    }

    if (role === 2) {
      return [
        ...common,
        { title: 'Eventos (CRUD)', url: '/eventos-crud', icon: 'create' },
        { title: 'Recintos (CRUD)', url: '/recintos-crud', icon: 'home' },
        { title: 'Asientos (CRUD)', url: '/asientos-crud', icon: 'grid' },
        { title: 'Reportes', url: '/reportes', icon: 'bar-chart' }
      ];
    }

    return common;
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
