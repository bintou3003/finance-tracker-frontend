import { Component, OnInit } from '@angular/core';
import { FinanceService } from '../../services/finance.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'], 
  standalone: false
})
export class Dashboard implements OnInit {
  income = 0;
  expense = 0;
  goals: any[] = [];

  constructor(private finance: FinanceService) {}

  ngOnInit() {
    this.finance.getTransactions().subscribe(list => {
      this.income = list.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      this.expense = list.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    });

    this.finance.getGoals().subscribe(data => this.goals = data);
  }
}