import { Injectable } from '@angular/core';

export interface Aviso {
  id: number;
  titulo: string;
  descripcion: string;
  fecha: string;
  imagen?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AvisosService {

  private avisos: Aviso[] = [];

  constructor() {
    this.cargar();
  }

  cargar() {
    const data = localStorage.getItem('avisos');
    this.avisos = data ? JSON.parse(data) : [];
  }

  getAvisos() {
    return this.avisos;
  }

  agregar(aviso: Aviso) {
    this.avisos.push(aviso);
    localStorage.setItem('avisos', JSON.stringify(this.avisos));
  }

  eliminar(id: number) {
    this.avisos = this.avisos.filter(a => a.id !== id);
    localStorage.setItem('avisos', JSON.stringify(this.avisos));
  }
}
