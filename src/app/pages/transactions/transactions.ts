import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { FinanceService } from "../../services/finance.service";
import { AuthService } from "../../services/auth.service";

@Component({ 
  selector: "app-transactions", 
  templateUrl: "./transactions.html", 
  standalone: false 
})
export class Transactions implements OnInit {
  transactionForm: FormGroup;
  list: any[] = []; categories: any[] = [];

  constructor(private fb: FormBuilder, private finance: FinanceService, private auth: AuthService) {
    this.transactionForm = this.fb.group({
      amount: [0, Validators.required],
      type: ["expense"],
      category_id: [""],
      description: [""]
    });
  }
  ngOnInit() {
    this.finance.getTransactions().subscribe(d => this.list = d);
    this.finance.getCategories().subscribe(d => this.categories = d);
  }
  onSubmit() {
    const data = { ...this.transactionForm.value, user_id: this.auth.getUserId() };
    this.finance.addTransaction(data).subscribe(() => this.ngOnInit());
  }
}