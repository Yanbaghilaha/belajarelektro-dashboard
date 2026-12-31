import {createFileRoute,Navigate} from '@tanstack/react-router'
import {ArrowRight,CalendarDays,ArrowUpRight} from 'lucide-react'
import {Account} from '../account'
import landing from '../landing.json'
import {batches,fields,help,start,dateText,now,type Filters} from './kalender'
import '../home.css'

export const Route=createFileRoute('/')({
  validateSearch:(s):Filters=>Object.fromEntries(Object.entries(s).filter(([key,v])=>
    ['training','tampilan','bulan','q','bidang'].includes(key)&&typeof v==='string')),
  head:()=>({meta:[{title:'Belajar Elektro · Pelatihan Teknik Elektro'}]}),
  component:Home,
})

const testimonials=[
  landing.info['plts-januari-2027'].reviews.find(r=>r.name==='Rainda Ramadan'),
  landing.info.switchgeardes2026.reviews.find(r=>r.name==='Riswandi Rukman'),
  landing.info['plc-jan-2027'].reviews.find(r=>r.name==='R. P.'),
].filter(r=>r!==undefined)

function Home(){
  const search=Route.useSearch()
  if(Object.keys(search).length)return <Navigate to="/kalender" search={search} replace/>
  const upcoming=batches.filter(b=>start(b)>=now().slice(0,10)).slice(0,3)
  const trainers=upcoming.map(b=>landing.info[b.id as keyof typeof landing.info].trainers[0])
  return <div className="home">
    <header><div className="wrap bar">
      <a href="/" className="brand"><img src="/belajar-elektro.svg" alt="Belajar Elektro"/></a>
      <div className="links"><a href="#tentang">Tentang Kami</a><a href="/kalender?tampilan=daftar">Training</a><a href="/kalender">Kalender</a><a href="#testimoni">Testimoni</a><a href={help}>Hubungi Kami</a></div>
      <Account/>
    </div></header>
    <main>
      <section className="wrap hero">
        <div>
          <small>Pelatihan teknik elektro</small>
          <h1>Belajar elektro dari <span>proyek nyata.</span></h1>
          <p>Belajar langsung dari praktisi industri. Mulai dari membaca diagram listrik hingga merancang PLTS dan memprogram PLC.</p>
          <div className="actions"><a className="contact" href="/kalender?tampilan=daftar">Jelajahi Training <ArrowRight/></a><a className="outline" href="/kalender"><CalendarDays/>Lihat Kalender</a></div>
          <div className="proof">
            <div>{trainers.map(t=><img key={t.image} src={t.image} alt={t.name}/>)}</div>
            <span><b>{landing.total} peserta</b> telah bergabung<sub>di {batches.length} batch melalui GoAkal</sub></span>
          </div>
        </div>
      </section>
      {!!upcoming.length&&<section className="programs"><div className="wrap">
        <div className="top"><h2>Training terdekat</h2><a href="/kalender">Lihat semua <ArrowRight/></a></div>
        <div className="courses">{upcoming.map((b,i)=>
          <a key={b.id} href={`/training/${b.id}`} className="card">
            <div><CalendarDays/>{dateText(start(b))}<ArrowUpRight/></div>
            <h3>{b.title}</h3>
            <div><img width="40" height="40" src={trainers[i].image} alt=""/><span>{trainers[i].name}<sub>{trainers[i].role}</sub></span></div>
          </a>
        )}</div>
      </div></section>}
      <section className="wrap about" id="tentang">
        <img loading="lazy" src="/panel-surya.jpg" alt="Instalasi panel surya"/>
        <div><small>Tentang kami</small><h2>Kenal lebih dekat dengan Belajar Elektro</h2>
        <p>Belajar Elektro Indonesia membantu mahasiswa, lulusan baru, dan engineer mempraktikkan teori kelistrikan lewat studi kasus bersama pengajar industri.</p>
        <p>Di kelas PLTS, misalnya, kamu bisa mencoba simulasi dengan PVSyst. Di kelas otomasi, kamu belajar menguji logika program PLC dan mencari sumber kesalahan.</p>
        <div className="topics">{fields.map(f=><a key={f} href={`/kalender?tampilan=daftar&bidang=${encodeURIComponent(f)}`}>{f}</a>)}</div></div>
      </section>
      {!!testimonials.length&&<section id="testimoni" className="programs">
        <div className="wrap">
          <small>Testimoni alumni</small>
          <h2>Pengalaman peserta Belajar Elektro</h2>
          <div className="courses">
            {testimonials.map(r=><figure className="card" key={r.name}>
              <blockquote>“{r.quote}”</blockquote>
              <figcaption>
                <span aria-hidden="true">{r.name.split(' ').slice(0,2).map(word=>word[0]).join('')}</span>
                <div><strong>{r.name}</strong><sub>{r.role||'Alumni Belajar Elektro'}</sub></div>
              </figcaption>
            </figure>)}
          </div>
        </div>
      </section>}
    </main>
    <footer className="siteFooter">
      <div className="wrap">
        <div className="footerLinks">
          <div><a className="brand" href="/"><img src="/belajar-elektro.svg" alt="Belajar Elektro"/></a>
            <p>Pelatihan teknik elektro berbasis studi kasus bersama praktisi industri.</p>
          </div>
          <div><strong>Belajar Elektro</strong><a href="#tentang">Tentang kami</a><a href="#testimoni">Testimoni alumni</a></div>
          <div><strong>Pelatihan</strong><a href="/kalender?tampilan=daftar">Daftar training</a><a href="/kalender">Kalender training</a></div>
          <div><strong>Hubungi kami</strong><a href={help} target="_blank" rel="noreferrer">WhatsApp admin <ArrowUpRight/></a><a href={help}>0878 1103 5352</a></div>
        </div>
        <div className="copyright">© {now().slice(0,4)} Belajar Elektro Indonesia</div>
      </div>
    </footer>
  </div>
}
