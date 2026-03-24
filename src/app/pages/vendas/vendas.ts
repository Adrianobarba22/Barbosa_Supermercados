import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-vendas',
  imports: [CommonModule],
  templateUrl: './vendas.html',
  styleUrl: './vendas.scss',
})
export class Vendas {

   carrinho = [
    { nome: 'Arroz', preco: 5 },
    { nome: 'Leite', preco: 4 }
  ];

  get total() {
    return this.carrinho.reduce((t, i) => t + i.preco, 0);
  }

  finalizar() {
    alert('Compra finalizada!');
  }
}
