import { Component } from '@angular/core';
import { CaptchaImage } from '../../models/CaptchaImage';
import { StateService } from '../../services/state-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-level3',
  imports: [CommonModule, FormsModule],
  templateUrl: './level3.html',
  styleUrl: './level3.css',
})
export class Level3 {
  captchaImages: CaptchaImage[] = [];
  constructor(public stateService: StateService) { }

  ngOnInit() {
    const level = this.stateService.getCurrentLevel();
    if (level) {
      this.captchaImages = level.captchaImages;
    }
  }

  toggleSelect(image: CaptchaImage) {
    image.selected = !image.selected;
    this.stateService.saveState();
  }

}
