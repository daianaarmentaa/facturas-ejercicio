import { modelOptions, prop, getModelForClass } from "@typegoose/typegoose";

@modelOptions({
    schemaOptions: {
        collection:'facturas',
        timestamps:false //agregar dos atributos createdAt y updatedAt

    },
    options:{}
})

export class Factura{
    @prop({required:true})
    public rfc_receptor!:number;
    @prop({required:true, unique:true})
    public numero_serie!:number;
    @prop({required:true, unique:true})
    public total_impuestos!:number;

}

export const FacturaModel= getModelForClass(Factura);