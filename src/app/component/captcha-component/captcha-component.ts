import { Component } from '@angular/core';
import { StateService } from '../../services/state-service';
import { Router } from '@angular/router';
import { Level1 } from '../../sub-component/level1/level1';
import { Level2 } from '../../sub-component/level2/level2';
import { CommonModule } from '@angular/common';
import { Level } from '../../models/state';
import { Level3 } from '../../sub-component/level3/level3';

@Component({
  selector: 'app-captcha-component',
  imports: [Level1, Level2, Level3, CommonModule],
  templateUrl: './captcha-component.html',
  styleUrl: './captcha-component.css',
})


export class CaptchaComponent {
  constructor(public stateService: StateService, private router: Router) { }

  public level: Level | null = null;
  public errorMessage: string | null = null;
  public instructionMessage: string | null = "";

  ngOnInit(): void {
    if (!this.stateService.getState().isStarted) {
      this.router.navigate(['/']);
    }else if (this.stateService.isDone()) {
      this.router.navigate(['/result']);
    } else {
      this.level = this.stateService.getLevelByIndex(this.stateService.getLevel());
    }
  }


  public previousLevel(): void {
    this.stateService.decreaseLevel();
    this.level = this.stateService.getLevelByIndex(this.stateService.getLevel());
  }


  public nextLevel(): void {
    if (!this.level) return;
    this.level.numberOfAttempts++;


    if (this.level.isCorrect()) {
      this.level.isPassed = true;
      this.errorMessage = null;
    } else {
      this.level.isPassed = false;
      this.errorMessage = "Incorrect! Please try again.";
      return;
    }


    if (this.stateService.isMaxLevel()) {
      this.stateService.markAsDone();
      this.router.navigate(['/result']);
      return;
    }

    this.stateService.increaseLevel();
    this.level = this.stateService.getLevelByIndex(this.stateService.getLevel());
  }

}


