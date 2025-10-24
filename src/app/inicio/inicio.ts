import { Component, inject } from '@angular/core';
import { Produto } from '../produto';
import { LojaService } from '../loja-service';
import { routes } from '../app.routes';
import { Router } from '@angular/router';
import { DecimalPipe } from '@angular/common';



@Component({
  selector: 'app-inicio',
  imports: [DecimalPipe],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'

})
export class Inicio {
    loja = inject(LojaService)
  produtos: Produto[] = [];
  erro: boolean = false;
  loading: boolean = false;


  constructor(
    private router: Router
  ) {}

  ngOnInit(){
    this.buscarProdutos();
  }

  buscarProdutos(){
    this.loading = true;
    this.loja.obterProdutos().subscribe({
      next: (res: any) => {
        this.produtos = res || [] ;
        this.erro = false;
        this.loading = false;

      },
      error: () => {
        this.erro = true;
        this.loading = false;
      }
    })
  }

   verDetalhes(id: number) {
    this.router.navigate(['/id', id]);

  }
}


