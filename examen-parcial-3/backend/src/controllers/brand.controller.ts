import  type { Request, Response } from "express";
import { Brand } from "../models/index.ts";

export class BrandController {
  
     public createBrand = async (req: Request, res: Response) => {
        try {
            const { name, description } = req.body
            const brand = await Brand.create({ name, description })

            res.status(201).json({
                id: brand.id,
                name: brand.name,
                description: brand.description,
            })
        } catch (er) {
            console.log("internal server error" + er)
            res.status(500).json({ message: "internal server error"})
        }
    }
  
}