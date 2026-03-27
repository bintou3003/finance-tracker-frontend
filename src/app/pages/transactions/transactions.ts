import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FinanceService } from '../../services/finance.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-transactions',
  templateUrl: './transactions.html',
  styleUrls: ['./transactions.css'],
  standalone: false
})
export class Transactions implements OnInit {
  transactionForm: FormGroup;
  list: any[] = [];
  categories: any[] = [];
  userId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private finance: FinanceService,
    private auth: AuthService
  ) {
    this.transactionForm = this.fb.group({
      description: ['', Validators.required],
      amount: [null, [Validators.required, Validators.min(0.01)]],
      type: ['EXPENSE', Validators.required],
      category_id: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    const user = this.auth.getUser();
    this.userId = user ? user.id : null;

    if (this.userId) {
      this.loadTransactions();
      this.loadCategories();
    }
  }

  loadTransactions(): void {
    if (this.userId) {
      this.finance.getTransactions(this.userId).subscribe(data => {
        this.list = data;
      });
    }
  }

  loadCategories(): void {
    this.finance.getCategories().subscribe(data => this.categories = data);
  }

  onSubmit(): void {
    if (this.transactionForm.valid && this.userId) {
      // Extraction et restructuration pour JPA
      const { category_id, ...rest } = this.transactionForm.value;

      const newTransaction = {
        ...rest,
        user: { id: this.userId }, // Liaison utilisateur
        category: { id: category_id }, // Transformation ID en objet Category
        date: new Date().toISOString().split('T')[0]
      };

      this.finance.addTransaction(newTransaction).subscribe(() => {
        this.transactionForm.reset({ type: 'EXPENSE', category_id: '' });
        this.loadTransactions();
      });
    }
  }

  onDelete(id: number): void {
    if (confirm("Supprimer ce mouvement ?")) {
      this.finance.deleteTransaction(id).subscribe(() => this.loadTransactions());
    }
  }
}