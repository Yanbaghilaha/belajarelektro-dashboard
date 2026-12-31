import {createRoot} from 'react-dom/client'
import {createHashHistory, createRootRoute, createRoute, createRouter, RouterProvider} from '@tanstack/react-router'
import '@fontsource-variable/inter'
import '../src/style.css'
import {Route as home} from '../src/routes/index'
import {Route as calendar} from '../src/routes/kalender'
import {Route as training} from '../src/routes/training.$slug'

const root=createRootRoute()
const routes=[home,calendar,training].map((route,index)=>createRoute({
  ...route.options,
  path:['/','/kalender','/training/$slug'][index],
  getParentRoute:()=>root,
}))
const router=createRouter({routeTree:root.addChildren(routes),history:createHashHistory()})

// The online pages also use plain anchors. Keep those inside this one document.
document.addEventListener('click',event=>{
  if(event.defaultPrevented||!(event.target instanceof Element))return
  const href=event.target.closest('a')?.getAttribute('href')
  if(href?.startsWith('/')&&!href.startsWith('//')){
    event.preventDefault()
    location.hash=href
    window.scrollTo(0,0)
  }else if(href==='#tentang'||href==='#testimoni'){
    event.preventDefault()
    document.querySelector(href)?.scrollIntoView()
  }
})
createRoot(document.getElementById('app')!).render(<RouterProvider router={router}/>)
