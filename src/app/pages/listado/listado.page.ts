import { Component, OnInit } from '@angular/core';
import {
  IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle,
  IonContent, IonHeader, IonToolbar, IonButtons, IonTitle
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { AvisosService, Aviso } from '../../services/avisos';
import { FormatoFechaPipe } from '../../pipes/formato-fecha-pipe';

@Component({
  selector: 'app-listado',
  standalone: true,
  templateUrl: './listado.page.html',
  styleUrls: ['./listado.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    RouterLink,
    NgFor,
    NgIf,
    FormatoFechaPipe // <= AHORA SÍ
  ]
})
export class ListadoPage implements OnInit {

  avisos: Aviso[] = [];

  constructor(private avisosService: AvisosService) {}

  ngOnInit() {
    this.avisos = this.avisosService.getAvisos();
  }

  eliminar(id: number) {
    this.avisosService.eliminar(id);
    this.avisos = this.avisosService.getAvisos();
  }
}
