import { HttpInterceptorFn } from "@angular/common/http";

export const jwtInterceptor:
HttpInterceptorFn=(req,next)=>{

 const user=
 JSON.parse(
 localStorage.getItem('user')!
 );

 if(user){

   req=req.clone({
     headers:req.headers.set(
       'Authorization',
       'Bearer '+user.token
     )
   });

 }

 return next(req);
};