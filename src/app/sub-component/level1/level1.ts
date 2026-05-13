import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { StateService } from '../../services/state-service';
import { Level } from '../../models/state';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'
@Component({
  selector: 'app-level1',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './level1.html',
  styleUrl: './level1.css',
})
export class Level1 implements AfterViewInit {

  constructor(public stateService: StateService) { }

  @ViewChild('captchaCanvas')
  canvasRef!: ElementRef<HTMLCanvasElement>;

  @ViewChild('captchaInput') captchaInput!: ElementRef<HTMLInputElement>;

  private ctx!: CanvasRenderingContext2D;

  public level: Level | null = null;
  ngOnInit() {
    this.level = this.stateService.getLevelByIndex(1);
  }

  ngAfterViewInit() {
    const canvas = this.canvasRef.nativeElement;
    const context = canvas.getContext('2d');
    if (!context) return;
    this.ctx = context;

    this.generateCaptcha();
  }

  generateCaptcha() {
    const text = this.stateService.getLevelProblem(1);
    console.log(text);

    this.drawCaptchaText(text);
    this.addNoiseLines();
    this.addNoiseDots();
  }

  drawCaptchaText(text: string) {
    const canvas = this.canvasRef.nativeElement;
    const ctx = this.ctx;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#f3f4f6';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#111827';

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const x = 30 + i * 30;
      const y = 45;

      const angle = (Math.random() - 0.5) * 0.6;

      const fontSize = 24 + Math.random() * 16;
      ctx.font = `${fontSize}px Arial`;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillText(char, 0, 0);
      ctx.restore();
    }
  }

  addNoiseLines() {
    const canvas = this.canvasRef.nativeElement;
    const ctx = this.ctx;

    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.strokeStyle = '#6b7280';
      ctx.stroke();
    }
  }

  addNoiseDots() {
    const canvas = this.canvasRef.nativeElement;
    const ctx = this.ctx;

    for (let i = 0; i < 40; i++) {
      ctx.fillRect(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        2,
        2
      );
    }
  }
}
