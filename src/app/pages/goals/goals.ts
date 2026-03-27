import { Component, OnInit } from '@angular/core';
import { FinanceService } from '../../services/finance.service';

@Component({
  selector: 'app-goals',
  templateUrl: './goals.html',
  standalone: false
})
export class Goals implements OnInit {
  goalsList: any[] = [];

  constructor(private finance: FinanceService) {}

  ngOnInit() {
    this.finance.getGoals().subscribe(data => this.goalsList = data);
  }
}