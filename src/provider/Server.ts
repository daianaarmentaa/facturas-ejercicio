import express, { Request, Response } from "express";
import AbstractController from "../controllers/AbstractController";
import { dbnosql } from "../modelsNOSQL";

class Server {
  //Atributos
  private app: express.Application;
  private port: number;
  private env: string;

  //Métodos constructores y públicos
  constructor(appInit: {
    port: number;
    env: string;
    middlewares: any[];
    controllers: AbstractController[];
  }) {
    this.app = express();
    this.port = appInit.port;
    this.env = appInit.env;
    this.initMiddlewares(appInit.middlewares);
    this.initControllers(appInit.controllers);
    this.connectDB();
  }

  //Métodos
  private initMiddlewares(middlewares: any[]) {
    middlewares.forEach(middleware => {
      this.app.use(middleware);
    })
  };

  private initControllers(controllers:AbstractController[]):void {
    this.app.get('/',(req:Request, res:Response)=>{
        console.log('Health check');
        res.send("Server is ok");
    });
    controllers.forEach(controller => {
        this.app.use("/" + controller.prefix,controller.router);
    });
  };

  private async connectDB() {
    try{
      await dbnosql.connect();

    } catch(err){
      console.log(err)
    }

  }

  public init():void{
    this.app.listen(this.port, () => {
        console.log(`Server running on port ${this.port} in ${this.env} mode`)
    })
  }


}

export default Server;
