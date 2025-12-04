import express from "express";

declare global {
  namespace Express {
    interface Request {
        rol: number 
        email_user:string
        distid:string
        usuario:number
    }
  }
}