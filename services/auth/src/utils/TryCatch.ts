import { Request, Response, NextFunction, RequestHandler } from "express";
import ErrorHandler from "./errorHandler.js";

export const TryCatch = (
  controller: (req: Request, res: Response, next: NextFunction) => Promise<any>,
): RequestHandler => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await controller(req, res, next);
    } catch (error: any) {
      if (error instanceof ErrorHandler) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      res.status(500).json({
        message: error.message,
      });
    }
  };
};

/*
import  {Request, Response, NextFunction,RequestHandler} from 'express'


export const TryCatch(controller:(req:Request, res:Response , next:NextFunction)=>Promise<any>)RequestHandler=>{

return async (req, res, next)=>{
try{

await controller(req, res, next)
}catch(error:any){

if(error instanceof ErrorHandler ){
return res.status(error.statusCode).json(error.message)
}

res.status(500).json({
message:errr.message});
}
}

}




*/
