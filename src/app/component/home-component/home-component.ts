import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StateService } from '../../services/state-service';

@Component({
  selector: 'app-home-component',
  imports: [],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {
  constructor(public stateService: StateService, public router: Router) { }

  ngOnInit() {
    if (this.stateService.getState().isStarted) {
      this.router.navigate(['/captcha']);
    }
  }

  start() {
    this.stateService.resetLevel();
    this.stateService.start();
    this.router.navigate(['/captcha']);
  }
}
