import {createFileRoute, Link, Navigate} from '@tanstack/react-router'
import {useEffect,useState} from 'react'
import {ArrowUpRight,BookOpen,CalendarDays,ChevronDown,ChevronLeft,ChevronRight,Clock3,Headset,List,Search,SlidersHorizontal,Users} from 'lucide-react'
import landing from '../landing.json'
import {Account} from '../account'
import {Button} from '../components/ui/button'
import data from '../training.json'

type Batch=typeof data[number]
type Filters={training?:string,bulan?:string,tampilan?:string,q?:string,bidang?:string}
export const Route=createFileRoute('/kalender')({
 validateSearch:(s):Filters=>({
   training:typeof s.training==='string'?s.training:undefined,
   bulan:typeof s.bulan==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(s.bulan)?s.bulan:undefined,
   tampilan:typeof s.tampilan==='string'?s.tampilan:undefined,
   q:typeof s.q==='string'?s.q:undefined,
   bidang:typeof s.bidang==='string'?s.bidang:undefined,
 }),
 component:Dashboard
})
const help='https://wa.me/6287811035352'
const fields=['Sistem Tenaga','Otomasi','Desain','Pemeliharaan','Energi Terbarukan']
const dateText=(key:string,options:Intl.DateTimeFormatOptions={day:'numeric',month:'long',year:'numeric'})=>new Date(key+'T12:00:00Z').toLocaleDateString('id-ID',{...options,timeZone:'UTC'})
const monthText=(key:string)=>dateText(key+'-01',{month:'long',year:'numeric'})
const start=(b:Batch)=>b.sessions[0]?.date||b.month
const end=(b:Batch)=>b.sessions.at(-1)?.date||b.month
const batches=[...data].sort((a,b)=>start(a).localeCompare(start(b)))
const sessions=batches.flatMap(b=>b.sessions.map((s,i)=>({...s,b,i}))).sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time))
const color=(b:Batch)=>['sky','amber','mint','violet','sky'][b.topic%5]
const now=()=>new Date(Date.now()+7*3600000).toISOString()
const clock=(time:string)=>time?time+' WIB':''

function Dashboard(){
 const params=Route.useSearch()
 const navigate=Route.useNavigate()
 const [instant,setInstant]=useState(now)
 const [small,setSmall]=useState(false)
 useEffect(()=>{
   const media=matchMedia('(max-width: 760px)')
   const update=()=>setSmall(media.matches)
   update()
   media.addEventListener('change',update)
   const timer=setInterval(()=>setInstant(now()),1000)
   return ()=>{clearInterval(timer);media.removeEventListener('change',update)}
 },[])
 const today=instant.slice(0,10)
 const future=batches.filter(b=>end(b)>=today)
 const month=params.bulan||sessions.find(s=>s.date>=today)?.date.slice(0,7)||today.slice(0,7)
 const view=params.tampilan||(small?'agenda':'kalender')
 const list=view==='daftar'
 const detail=batches.find(b=>b.id===params.training)
 const query=params.q||''
 const matches=(b:Batch)=>(!params.bidang||fields[b.field]===params.bidang)&&`${b.title} ${b.short}`.toLowerCase().includes(query.trim().toLowerCase())
 const visible=sessions.filter(s=>s.date.startsWith(month)&&matches(s.b))
 const catalog=[...future,...batches.filter(b=>end(b)<today).reverse()].filter(matches)
 const update=(patch:Filters)=>navigate({search:{...params,...patch},replace:true,resetScroll:false})
 const target=(b:Batch)=>({to:'/training/$slug' as const,params:{slug:b.id},search:{...params,training:undefined}})
 const [year,m]=month.split('-').map(Number)
 const change=(by:number)=>update({bulan:new Date(Date.UTC(year,m-1+by,1)).toISOString().slice(0,7)})
 const offset=(new Date(Date.UTC(year,m-1,1)).getUTCDay()+6)%7
 const length=new Date(Date.UTC(year,m,0)).getUTCDate()
 const count=new Set(visible.map(s=>s.b.id)).size
 const empty=!visible.length&&!list||list&&!catalog.length
 if(detail)return <Navigate {...target(detail)} replace/>
 return <>
 <header><div className="wrap bar">
   <a href="/" className="brand"><img src="/belajar-elektro.svg" alt="Belajar Elektro"/></a>
   <div className="time"><Clock3/>{instant.slice(11,16).replace(':','.')} WIB</div>
   <Account/>
 </div></header>
 <div className="wrap layout">
 <aside>
  <nav className="card"><small>Menu Utama</small>
    <a href="/kalender" aria-current={!list?'page':undefined} className={!list?'active':''}><CalendarDays/>Kalender</a>
    <a href="/kalender?tampilan=daftar" aria-current={list?'page':undefined} className={list?'active':''}><BookOpen/>Daftar Training</a>
    <a href={help} target="_blank" rel="noreferrer"><Headset/>Bantuan<ArrowUpRight className="external"/></a>
  </nav>
  {!!future.length&&<section className="card upcoming"><small>Training Terdekat</small>
   {future.slice(0,3).map(b=>{
    const s=b.sessions.find(s=>s.date>=today)!
     return <Link key={b.id} {...target(b)} className="soon">
     <span className={'date '+color(b)}>{s.date.slice(-2)}<em>{dateText(s.date,{month:'short'})}</em></span>
     <span>{b.short}<sub>{clock(s.time)}</sub></span><ChevronRight/>
    </Link>
   })}
  </section>}
 </aside>
  <main>
  <div className="top">
    <div><h1>{list?'Daftar Training':'Kalender Training'}</h1>
    <p>{list?`${catalog.length} batch`:`${count} training · ${visible.length} sesi bulan ini`}</p></div>
    <div className="filters">
     <label><Search/><input aria-label="Cari training" type="search" placeholder="Cari training..." value={query} onChange={e=>update({q:e.target.value||undefined})}/></label>
     <label className="filter"><SlidersHorizontal/>{params.bidang||'Semua Bidang'}<ChevronDown/><select aria-label="Filter bidang" value={params.bidang||''} onChange={e=>update({bidang:e.target.value||undefined})}><option value="">Semua Bidang</option>{fields.map(f=><option key={f}>{f}</option>)}</select></label>
    </div>
  </div>
  <section className="card calendar">
   {!list&&<div className="toolbar">
    <div className="month"><button aria-label="Bulan sebelumnya" onClick={()=>change(-1)}><ChevronLeft/></button><h2 aria-live="polite">{monthText(month)}</h2><button aria-label="Bulan berikutnya" onClick={()=>change(1)}><ChevronRight/></button></div>
    <Button variant="secondary" className="today" onClick={()=>update({bulan:today.slice(0,7)})}>Hari ini</Button>
    <div className="switch">{['kalender','agenda'].map((v,i)=><button key={v} aria-pressed={view===v} onClick={()=>update({tampilan:v})}>{i?<List/>:<CalendarDays/>}{v}</button>)}</div>
   </div>}
   {!list&&view!=='agenda'&&<div className="grid">
    {['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'].map(d=><div className="weekday" key={d}>{small?d.slice(0,3):d}</div>)}
    {Array.from({length:Math.ceil((offset+length)/7)*7},(_,i)=>{
      const date=new Date(Date.UTC(year,m-1,i-offset+1)).toISOString().slice(0,10)
      return <div key={date} className={'day '+(!date.startsWith(month)?'muted':date===today?'current':'')}>
       <span>{Number(date.slice(-2))}</span>
       {visible.filter(s=>s.date===date).map(({b,time})=><Link {...target(b)} key={b.id} className={`event ${color(b)} ${end(b)<today?'past':''}`} title={`${b.title} · ${clock(time)}`}><strong>{b.short}</strong><sub>{end(b)<today?'Selesai':clock(time.split('–')[0])}</sub></Link>)}
      </div>
    })}
   </div>}
   {(list||view==='agenda')&&(list?catalog.map(b=>({b,date:start(b),time:'',i:-1})):visible).map(({b,date,time,i})=>
     <Link key={b.id+date} {...target(b)} className={'row '+color(b)+(end(b)<today?' past':'')}>
      <span className="date">{date.length>7?date.slice(-2):'—'}<em>{dateText(date.length>7?date:date+'-01',{month:'short'})}</em></span>
      <div><strong>{b.title}</strong><sub>{fields[b.field]} · {list?monthText(b.month):`Sesi ${i+1} ${clock(time)}`}{end(b)<today?' · Selesai':''}</sub></div><ChevronRight/>
     </Link>)}
   {empty&&<div className="empty">Tidak ada training {list?'yang cocok':'bulan ini'}. <Link to="/kalender" search={{...params,tampilan:'daftar',q:list?undefined:params.q,bidang:list?undefined:params.bidang}}>{list?'Hapus filter':'Cari di semua bulan'}</Link></div>}
  </section>
  <footer><Users/>{landing.total} peserta unik telah bergabung di {batches.length} batch GoAkal · Waktu Indonesia Barat (WIB)</footer>
 </main>
 </div></>
}

export {batches,fields,help,monthText,dateText,clock,start,end,now}
export type {Filters}
