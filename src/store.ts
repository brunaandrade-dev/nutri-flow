import {useEffect,useState} from 'react';
export type Meal={id:string;name:string;type:string;kcal:number;protein:number;carbs:number;fat:number};
export type Day={meals:Meal[];water:number};
export type Data={days:Record<string,Day>;goal:number;waterGoal:number};
export const dateKey=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const emptyDay:Day={meals:[],water:0};
export const total=(meals:Meal[])=>meals.reduce((a,m)=>({kcal:a.kcal+m.kcal,protein:a.protein+m.protein,carbs:a.carbs+m.carbs,fat:a.fat+m.fat}),{kcal:0,protein:0,carbs:0,fat:0});
export function useDiary(){const [data,setData]=useState<Data>(()=>{try{const raw=localStorage.getItem('nutriflow-v1');if(raw)return JSON.parse(raw)}catch{}return {days:{},goal:2000,waterGoal:2000}});useEffect(()=>{try{localStorage.setItem('nutriflow-v1',JSON.stringify(data))}catch{}},[data]);return [data,setData] as const;}
