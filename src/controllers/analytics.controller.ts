import { Request, Response } from "express";
import { getForcast, getWeather } from "../services/weathe.service";
import { getWarning } from "../utils/warning";

export const getCity = async (req: Request<{ name: string }>, res: Response) => {
    console.log("apihit.....")
    try {
        const { name } = req.params;
        console.log(name)
        const current = await getWeather(name);
        const forecast = await getForcast(name);

        res.json({
            city: name,
            current,
            forecast,
            warning: getWarning(current.temp)
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "error",
            error
        })
    }

}