import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FinanceService } from '../../services/finance.service';
import { AuthService } from '../../services/auth.service'; 

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  standalone: false
})
export class Dashboard implements OnInit {
 
  income: number = 0;
  expense: number = 0;
  balance: number = 0;
  goals: any[] = [];
  
  
  isLoading: boolean = true;

  constructor(
    private finance: FinanceService, 
    private auth: AuthService,      
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.isLoading = true;

    
    const currentUser = this.auth.getUser(); 
    const userId = currentUser ? currentUser.id : null;

    if (!userId) {
      console.error("Aucun utilisateur connecté !");
      this.isLoading = false;
      return;
    }

   
    this.finance.getTransactions(userId).subscribe({
      next: (list) => {
        console.log(`Données reçues pour l'utilisateur ${userId}:`, list);

        
        this.income = list
          .filter(t => t.type && t.type.toString().toUpperCase() === 'INCOME')
          .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

       
        this.expense = list
          .filter(t => t.type && t.type.toString().toUpperCase() === 'EXPENSE')
          .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

        
        this.balance = this.income - this.expense;
        
        this.isLoading = false;
        this.cdr.detectChanges();
        console.log("Dashboard mis à jour avec succès.");
      },
      error: (err) => {
        console.error("Erreur transactions:", err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });

    
    this.finance.getGoals().subscribe({
      next: (data) => {
        this.goals = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.log("Note: Objectifs non disponibles ou erreur 404.")
    });
  }
}