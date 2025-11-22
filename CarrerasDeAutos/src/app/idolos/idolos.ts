import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-idolos',
  imports: [CommonModule],
  templateUrl: './idolos.html',
  styleUrl: './idolos.css',
})
export class Idolos {
 images = [
    { src: 'assets/Franco.jpg', title: 'Slide 1', text: 'Texto 1', alt: 'Ídolo 1',
interval: 3000 },
    { src: 'assets/jmanuel.jpg', title: 'Slide 2', text: 'Texto 2', alt: 'Ídolo 2',
interval: 5000 },
    { src: 'assets/ortelli.jpg', title: 'Slide 3', text: 'Texto 3', alt: 'Ídolo 3' }
  ];
}
