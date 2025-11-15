import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  @Input() usuarioLogueado: boolean = false;
  @Input() nombreUsuario: string = '';
  @Output() loginClick = new EventEmitter<void>();

  abrirLogin() {
    this.loginClick.emit();
  }

  cerrarSesion() {
    // Notificar al componente padre
    window.location.reload();
  }

  irAPedidos() {
    console.log('Ir a Pedidos');
  }

  irAFacturar() {
    console.log('Ir a Facturar');
  }

  irAInventario() {
    console.log('Ir a Inventario');
  }
}
