import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Product {
  codigo: string;
  nombre: string;
  precio: number;
  descripcion: string;
  stock: number;
}

@Injectable({
  providedIn: 'root'
})

export class ProductService {
  private apiURL = "/api/listaproductos";

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiURL);
  }
}
