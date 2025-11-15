import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule, NgIf, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  @Input() mostrarModal: boolean = false;
  @Output() modalCerrado = new EventEmitter<void>();
  @Output() loginExitoso = new EventEmitter<string>();
  
  correo: string = '';
  password: string = '';
  errorMensaje: string = '';

  // 🔐 CREDENCIALES VÁLIDAS - MODIFICA AQUÍ
  // Puedes agregar más usuarios o cambiar estas credenciales
  credencialesValidas = [
    { correo: 'admin@rockdeveloper.com', password: 'admin123', nombre: 'Marcos Gavilanes' },
    { correo: 'usuario@test.com', password: 'password123', nombre: 'Eduardo Naula' },
    // Agrega más usuarios aquí:
    // { correo: 'otro@email.com', password: 'otrapassword', nombre: 'Nombre Usuario' },
  ];

  cerrarModal() {
    this.mostrarModal = false;
    this.errorMensaje = '';
    this.correo = '';
    this.password = '';
    this.modalCerrado.emit();
  }

  iniciarSesion() {
    this.errorMensaje = '';
    
    // Validar que los campos no estén vacíos
    if (!this.correo || !this.password) {
      this.errorMensaje = 'Por favor, complete todos los campos';
      return;
    }

    // Validar credenciales
    const credencialValida = this.credencialesValidas.find(
      cred => cred.correo === this.correo && cred.password === this.password
    );

    if (credencialValida) {
      // ✅ Login exitoso
      this.mostrarModal = false;
      this.errorMensaje = '';
      this.loginExitoso.emit(credencialValida.nombre);
    } else {
      // ❌ Credenciales incorrectas
      this.errorMensaje = 'Correo o contraseña incorrectos';
    }
  }

}
