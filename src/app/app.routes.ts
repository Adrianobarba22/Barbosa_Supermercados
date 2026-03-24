import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Produtos } from './pages/produtos/produtos';
import { Usuarios } from './pages/usuarios/usuarios';
import { Vendas } from './pages/vendas/vendas';



export const routes: Routes = [
  { path: '', component: Home },
  { path: 'usuarios', component: Usuarios },
  { path: 'produtos', component: Produtos },
  { path: 'vendas', component: Vendas }
];
