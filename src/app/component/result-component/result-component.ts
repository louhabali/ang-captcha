import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StateService } from '../../services/state-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-result-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './result-component.html',
  styleUrls: ['./result-component.css'],
})
export class ResultComponent {
  constructor(
    private router: Router,
    public stateService: StateService
  ) { }

  ngOnInit(): void {
    if (!this.stateService.getState().isStarted) {
      this.router.navigate(['/']);
    } else if (!this.stateService.isDone()) {
      this.router.navigate(['/captcha']);
    }
  }

  public restart(): void {
    this.stateService.resetLevel();
    this.router.navigate(['/']);
  }
}
