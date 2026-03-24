import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-home',
  imports: [MatCardModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

    produtos = [
    { nome: 'Arroz 1kg', preco: 5 },
    { nome: 'Leite 1L', preco: 4.5 },
    { nome: 'Maçã', preco: 3 }
  ];

  adicionarCarrinho(produto: any) {
    console.log('Adicionado:', produto);
  }
}

