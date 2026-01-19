import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { AvisosService, Aviso } from '../../services/avisos';
import {
  IonButton, IonItem, IonInput, IonTextarea, IonNote,
  IonHeader, IonToolbar, IonTitle, IonContent
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-formulario',
  standalone: true,
  templateUrl: './formulario.page.html',
  styleUrls: ['./formulario.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonInput,
    IonTextarea,
    IonButton,
    IonNote,
    FormsModule,
    NgIf,
  ]
})
export class FormularioPage {

  titulo = '';
  descripcion = '';
  imagen: string | null = null;
  stream!: MediaStream;

  @ViewChild('video') video!: ElementRef<HTMLVideoElement>;

  constructor(private avisosService: AvisosService, private router: Router) {}

  async activarCamara() {
    this.stream = await navigator.mediaDevices.getUserMedia({ video: true });
    this.video.nativeElement.srcObject = this.stream;
  }

  capturarFoto() {
    const videoEl = this.video.nativeElement;
    const canvas = document.createElement('canvas');
    canvas.width = videoEl.videoWidth;
    canvas.height = videoEl.videoHeight;
    canvas.getContext('2d')?.drawImage(videoEl, 0, 0, canvas.width, canvas.height);

    this.imagen = canvas.toDataURL('image/png');

    this.stream.getTracks().forEach(t => t.stop());
  }

  guardar() {
    if (this.titulo.length < 5 || this.descripcion.length < 20) return;

    const aviso: Aviso = {
      id: Date.now(),
      titulo: this.titulo,
      descripcion: this.descripcion,
      fecha: new Date().toISOString(),
      imagen: this.imagen || ''
    };

    this.avisosService.agregar(aviso);
    this.router.navigate(['/pages/listado']);
  }

}
