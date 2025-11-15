import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cards } from '../cards/cards';

@Component({
  selector: 'app-pagina-inicial',
  imports: [CommonModule, Cards],
  templateUrl: './pagina-inicial.html',
  styleUrl: './pagina-inicial.css',
})
export class PaginaInicial {
  @Input() usuarioLogueado: boolean = false;
}
