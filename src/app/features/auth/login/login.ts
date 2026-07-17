import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from "@angular/forms";
import { AuthService } from "../../../core/services/auth.service";
import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { Router } from "@angular/router";

@Component({selector: 'app-login',standalone: true,
  imports: [CommonModule,ReactiveFormsModule,MatCardModule,MatFormFieldModule,MatInputModule,MatButtonModule,MatCheckboxModule],
  templateUrl: './login.html',styleUrl: './login.css'})
export class Login {

 loginForm!:FormGroup;

 constructor(
   private fb:FormBuilder,
   private authService:AuthService,
   private router: Router
 ){}

 ngOnInit(){

   this.loginForm=this.fb.group({

     email:['',[Validators.required, Validators.email]],
     password:['',[Validators.required, Validators.minLength(6)]],
     remember:[false]

   });

 }

 login(){

   this.authService.login(
      this.loginForm.value
   );

 }
 onLogin() {
console.log('yes came on onLogin method ');
  console.log('and value is ',this.loginForm.value);

  if (this.loginForm.invalid) {

    alert('Please enter email/password');

    return;
  }

  localStorage.setItem(
    'isLoggedIn',
    'true'
  );

  alert('Login Successful');
   this.router.navigate(['/dashboard']);

}

}