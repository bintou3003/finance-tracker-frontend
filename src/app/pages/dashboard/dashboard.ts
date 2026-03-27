import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FinanceService } from '../../services/finance.service';
import { AuthService } from '../../services/auth.service'; // Assure-toi que le chemin est correct

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  standalone: false
})
export class Dashboard implements OnInit {
  // Variables de données
  income: number = 0;
  expense: number = 0;
  balance: number = 0;
  goals: any[] = [];
  
  // État de chargement
  isLoading: boolean = true;

  constructor(
    private finance: FinanceService, 
    private auth: AuthService,      // On injecte l'Auth pour savoir qui est connecté
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.isLoading = true;

    // 1. RÉCUPÉRATION DE L'ID UTILISATEUR
    // On récupère l'utilisateur depuis le localStorage ou le service Auth
    const currentUser = this.auth.getUser(); 
    const userId = currentUser ? currentUser.id : null;

    if (!userId) {
      console.error("Aucun utilisateur connecté !");
      this.isLoading = false;
      return;
    }

    // 2. APPEL FILTRÉ PAR USER_ID
    // Note : On passe userId à getTransactions()
    this.finance.getTransactions(userId).subscribe({
      next: (list) => {
        console.log(`Données reçues pour l'utilisateur ${userId}:`, list);

        // Calcul des Revenus
        this.income = list
          .filter(t => t.type && t.type.toString().toUpperCase() === 'INCOME')
          .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

        // Calcul des Dépenses
        this.expense = list
          .filter(t => t.type && t.type.toString().toUpperCase() === 'EXPENSE')
          .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

        // Calcul du Solde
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

    // 3. CHARGEMENT DES OBJECTIFS (Aussi filtrés par utilisateur si possible)
    this.finance.getGoals().subscribe({
      next: (data) => {
        this.goals = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.log("Note: Objectifs non disponibles ou erreur 404.")
    });
  }
}