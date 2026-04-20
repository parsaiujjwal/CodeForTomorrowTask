import axios from "axios";
import { pool } from "../config/db";

const BASE = "https://api.openweathermap.org/data/2.5"
console.log(BASE,'hy')
export const getWeather = async (city: string) => {
 
    console.log('test 1 check ')

    const res = await axios.get(`${BASE}/weather`, {
        params: {
            q: city,
            appid: "623e97b81b10edbd4143c7099c797c24",
            units: "metric",
        }
    })
    console.log(res,'test 1 check ')
    const data = {
        city,
        temp: res.data.main.temp,
        min_temp: res.data.main.temp_min,
        max_temp: res.data.main.temp_max,
    }
    console.log('data',data)
    await pool.query(`insert into weather(city,temp,min_temp,max_temp)values($1,$2,$3,$4)`,
        [data.city, data.temp, data.min_temp, data.max_temp]);

    return data;
}

export const getForcast = async (city: string) => {
    const res = await axios.get(`${BASE}/forecast`, {
        params: {
            q: city,
            appid: "623e97b81b10edbd4143c7099c797c24",
            units: "metric",
        }
    })
    return res.data.list.slice(0,5).map((item:any)=>({
        data:item.dt_txt,
        temp:item.main.temp,
    }))
}