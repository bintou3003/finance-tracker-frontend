import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.html',
  styleUrls: ['./layout.css'], 
  standalone: false 
})
export class Layout {
  constructor(public auth: AuthService) {}

  onLogout() {
    this.auth.logout();
  }
}