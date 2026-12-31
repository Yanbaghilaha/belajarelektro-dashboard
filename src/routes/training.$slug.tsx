import {createFileRoute, Link} from '@tanstack/react-router'
import {ArrowLeft,ArrowUpRight,CalendarDays,Check,Headset,Users} from 'lucide-react'
import {batches,fields,help,monthText,dateText,clock,start,end,now,type Filters} from './kalender'
import {Account} from '../account'
import landing from '../landing.json'

export const Route=createFileRoute('/training/$slug')({
  validateSearch:(s):Filters=>Object.fromEntries(Object.entries(s).filter(([key,v])=>
    ['tampilan','bulan','q','bidang'].includes(key)&&typeof v==='string')),
  head:({params})=>({meta:[{title:`${batches.find(b=>b.id===params.slug)?.title??'Training'} · Belajar Elektro`}]}),
  component:Training
})

function Training(){
  const {slug}=Route.useParams()
  const filters=Route.useSearch()
  const b=batches.find(item=>item.id===slug)
  if(!b)return <main className="wrap landing"><h1>Training tidak ditemukan</h1><a href="/kalender">Kembali ke kalender</a></main>
  const today=now().slice(0,10)
  const done=end(b)<today
  const next=batches.find(other=>other.topic===b.topic&&start(other)>=today)
  const {count,trainers,features,reviews}=landing.info[b.id as keyof typeof landing.info]
  return <>
    <header><div className="wrap bar">
      <a href="/" className="brand"><img src="/belajar-elektro.svg" alt="Belajar Elektro"/></a>
      <div className="right"><Account/></div>
    </div></header>
    <main className="wrap landing">
      <Link className="back" to="/kalender" search={filters}><ArrowLeft/> Kembali ke {filters.tampilan==='daftar'?'daftar training':'kalender'}</Link>
      <article className="card sky">
        <div className="columns">
          <div>
            <small>{fields[b.field]} · {monthText(b.month)} {done?'· Selesai':''}</small>
            <h1>{b.title}</h1>
            <p>{b.description}</p>
            {trainers.map(t=><div className="teacher" key={t.name}>
              <img src={t.image} alt={t.name} width="56" height="56"/>
              <div><strong>{t.name}</strong><sub>{t.role||'Trainer Belajar Elektro'}</sub></div>
            </div>)}
            <h2>Jadwal training</h2>
            {b.sessions.length?b.sessions.map(s=><div className="session" key={s.date}>
              <CalendarDays/>{dateText(s.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}<b>{clock(s.time)}</b>
            </div>):<p>Tanggal sesi tidak tersedia.</p>}
          </div>
          <section className="purchase">
            <small>Biaya training</small>
            <h2>{b.price?'Rp'+b.price.toLocaleString('id-ID'):'Hubungi admin'}</h2>
            <p className="joined"><Users/>{count} peserta terdaftar di batch ini</p>
            {b.benefits.map((item,i)=><p key={i}><Check/>{item}</p>)}
            {done&&next?<Link className="contact" to="/training/$slug" params={{slug:next.id}} search={filters}>Lihat batch berikutnya<ArrowUpRight/></Link>
              :<a className="contact" target="_blank" rel="noreferrer" href={done?help:b.link}>{done?'Tanya jadwal baru':'Daftar di GoAkal'}<ArrowUpRight/></a>}
            <div className="total"><strong>{landing.total}</strong> peserta unik telah bergabung di {batches.length} batch Belajar Elektro melalui GoAkal.</div>
          </section>
        </div>
        {!!features.length&&<section><h2>Sekilas training</h2><div className="tiles">
          {features.map((f,i)=><div key={i}><strong>{f.title}</strong><p>{f.body}</p></div>)}
        </div></section>}
        {!!b.material.length&&<section><h2>Materi training</h2><ol>
          {b.material.map((item,i)=><li key={i}>{item.replace(/^\d+\.\s*/,'')}</li>)}
        </ol></section>}
        {!!reviews.length&&<section><h2>Testimoni alumni</h2><div className="tiles">
          {reviews.map((r,i)=><blockquote key={i}><p>“{r.quote}”</p><strong>{r.name||'Alumni Belajar Elektro'}</strong><sub>{r.role}</sub></blockquote>)}
        </div></section>}
      </article>
    </main>
  </>
}
