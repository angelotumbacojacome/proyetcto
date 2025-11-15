import { Component } from '@angular/core';
import { Header } from './header/header';
import { PaginaInicial } from './pagina-inicial/pagina-inicial';
import { Copyright } from './copyright/copyright';
import { Login } from './login/login';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Header, PaginaInicial, Copyright, Login],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  mostrarModal: boolean = false;
  usuarioLogueado: boolean = false;
  nombreUsuario: string = '';

  onLoginExitoso(nombre: string) {
    this.usuarioLogueado = true;
    this.nombreUsuario = nombre;
    this.mostrarModal = false;
  }
}
