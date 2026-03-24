import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-usuarios',
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.scss',
})
export class Usuarios {

   usuarios: any[] = [];
  usuario: any = {};

  salvar() {
    this.usuarios.push(this.usuario);
    this.usuario = {};
  }

  deletar(index: number) {
    this.usuarios.splice(index, 1);
  }
}
