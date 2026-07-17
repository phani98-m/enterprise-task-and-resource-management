import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
 providedIn:'root'
})
export class AuthService{

 private currentUser =
 new BehaviorSubject<any>(null);

 constructor(){}

 login(loginRequest:any){

   const mockJwt =
       'JWT_TOKEN_123';

   localStorage.setItem(
      'token',
      mockJwt
   );

   this.currentUser.next({
      role:'ADMIN'
   });

 }

 logout(){

   localStorage.clear();

   this.currentUser.next(null);

 }

 getRole(){

    return this.currentUser.value?.role;
 }

}