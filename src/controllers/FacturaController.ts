import { Request, Response } from "express";
import AbstractController from "./AbstractController";
import { FacturaModel } from "../modelsNOSQL/Factura";

export default class FacturaController extends AbstractController{

    private static _instance:FacturaController;

    public static get instance(): FacturaController {
        return this._instance || (this._instance = new this("Factura"));
    
    }

    protected initRoutes(): void {
        this.router.get('/listarFacturas', this.getListarFacturas.bind(this));
        this.router.post('/crearFactura',this.postCrearFactura.bind(this));
    }

    private async getListarFacturas(req: Request, res: Response): Promise<void> {
        try {
            const facturas = await FacturaModel.find().sort({createdAt:-1});
            res.status(200).json(facturas);
        } catch(err) {
            console.log(err);
            res.status
        }

    }

    private async postCrearFactura(req: Request, res: Response): Promise<void> {
        try{
            console. log (req. body) ;
            await FacturaModel. create(req.body) ;
            res. status (200).json({message: "Registro de factura exitoso"});
        }catch(err){
        console. log (err);
        res. status (500). json(err)

        }
    
    }
}

