import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  monsterSrc: string = 'assets/img/idle/1.png';
  usuario: string = '';
  clave: string = '';

  private seguirPunteroMouse: boolean = true;
  private anchoMitad: number = 0;
  private altoMitad: number = 0;
  private coverInterval: any = null;

  ngOnInit(): void {
    this.anchoMitad = window.innerWidth / 2;
    this.altoMitad = window.innerHeight / 2;
  }

  @HostListener('window:resize')
  onResize(): void {
    this.anchoMitad = window.innerWidth / 2;
    this.altoMitad = window.innerHeight / 2;
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (this.seguirPunteroMouse) {
      if (event.clientX < this.anchoMitad && event.clientY < this.altoMitad) {
        this.monsterSrc = 'assets/img/idle/2.png';
      } else if (event.clientX < this.anchoMitad && event.clientY > this.altoMitad) {
        this.monsterSrc = 'assets/img/idle/3.png';
      } else if (event.clientX > this.anchoMitad && event.clientY < this.altoMitad) {
        this.monsterSrc = 'assets/img/idle/5.png';
      } else {
        this.monsterSrc = 'assets/img/idle/4.png';
      }
    }
  }

  onUsuarioFocus(): void {
    this.seguirPunteroMouse = false;
  }

  onUsuarioBlur(): void {
    this.seguirPunteroMouse = true;
  }

  onUsuarioKeyup(): void {
    const len = this.usuario.length;
    if (len >= 0 && len <= 5) {
      this.monsterSrc = 'assets/img/read/1.png';
    } else if (len >= 6 && len <= 14) {
      this.monsterSrc = 'assets/img/read/2.png';
    } else if (len >= 15 && len <= 20) {
      this.monsterSrc = 'assets/img/read/3.png';
    } else {
      this.monsterSrc = 'assets/img/read/4.png';
    }
  }

  onClaveFocus(): void {
    this.seguirPunteroMouse = false;
    if (this.coverInterval) clearInterval(this.coverInterval);
    let cont = 1;
    this.coverInterval = setInterval(() => {
      this.monsterSrc = `assets/img/cover/${cont}.png`;
      if (cont < 8) {
        cont++;
      } else {
        clearInterval(this.coverInterval);
        this.coverInterval = null;
      }
    }, 60);
  }

  onClaveBlur(): void {
    this.seguirPunteroMouse = true;
    if (this.coverInterval) clearInterval(this.coverInterval);
    let cont = 7;
    this.coverInterval = setInterval(() => {
      this.monsterSrc = `assets/img/cover/${cont}.png`;
      if (cont > 1) {
        cont--;
      } else {
        clearInterval(this.coverInterval);
        this.coverInterval = null;
      }
    }, 60);
  }

  onSubmit(): void {
    console.log('Login:', this.usuario, this.clave);
  }
}
