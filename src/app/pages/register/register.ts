import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AuthService } from "../../services/auth.service";

@Component({ 
  selector: "app-register", 
  templateUrl: "./register.html", 
  standalone: false 
})
export class Register {
  regForm: FormGroup;
  constructor(private fb: FormBuilder, private auth: AuthService) {
    this.regForm = this.fb.group({
      full_name: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      password: ["", Validators.required]
    });
  }
  onSubmit() {
    if (this.regForm.valid) {
      this.auth.register(this.regForm.value).subscribe(() => alert("Inscription réussie !"));
    }
  }
}