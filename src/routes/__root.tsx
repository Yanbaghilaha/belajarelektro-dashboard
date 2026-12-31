import {createRootRoute,HeadContent,Scripts,Outlet} from '@tanstack/react-router'
import '@fontsource-variable/inter'
import '../style.css'
export const Route=createRootRoute({
  head:()=>({meta:[{charSet:'utf-8'},{name:'viewport',content:'width=device-width, initial-scale=1'},{title:'Kalender Training · Belajar Elektro'}]}),
  component:Outlet,
  shellComponent:({children})=><html lang="id"><head><HeadContent/></head><body>{children}<Scripts/></body></html>
})
