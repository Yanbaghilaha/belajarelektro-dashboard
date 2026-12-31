import {createFileRoute,Navigate} from '@tanstack/react-router'
import {useState,type FormEvent} from 'react'
import {Eye,EyeOff,ArrowLeft} from 'lucide-react'
import {client} from '../account'
import {Button} from '../components/ui/button'

export const Route=createFileRoute('/login')({
  head:()=>({meta:[{title:'Akun peserta · Belajar Elektro'}]}),
  component:Login
})

function Login(){
  const [register,setRegister]=useState(false)
  const [show,setShow]=useState(false)
  const [pending,setPending]=useState(false)
  const [message,setMessage]=useState('')
  const {data}=client.useSession()
  if(data)return <Navigate to="/kalender" search={{}} replace/>
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault()
    if(pending)return
    const form=new FormData(event.currentTarget)
    const email=String(form.get('email')).trim()
    const password=String(form.get('password'))
    const name=String(form.get('name')).trim()
    if(register&&!name)return setMessage('Masukkan nama lengkap.')
    setMessage('')
    setPending(true)
    try{
      const result=register?await client.signUp.email({name,email,password}):await client.signIn.email({email,password})
      if(!result.error){
        location.replace('/kalender')
        return
      }
      setMessage(register?'Akun gagal dibuat. Periksa data atau masuk jika sudah punya akun.':'Email atau kata sandi tidak sesuai.')
    }catch{setMessage('Tidak dapat terhubung. Silakan coba lagi.')}
    setPending(false)
  }
  return <main className="authPage">
    <div className="card">
      <a className="brand" href="/"><img src="/belajar-elektro.svg" alt="Belajar Elektro"/></a>
      <h1>{register?'Buat akun peserta':'Masuk ke akunmu'}</h1>
      <p>Gunakan akun Belajar Elektro, terpisah dari GoAkal.</p>
      <form onSubmit={submit}>
        {register&&<label>Nama lengkap<input autoComplete="name" name="name" maxLength={80} required/></label>}
        <label>Email<input autoComplete="email" name="email" type="email" required/></label>
        <label>Kata sandi<input autoComplete={register?'new-password':'current-password'} name="password" type={show?'text':'password'} placeholder="Minimal 8 karakter" required minLength={8} maxLength={128}/>
          <button type="button" aria-label={show?'Sembunyikan kata sandi':'Tampilkan kata sandi'} onClick={()=>setShow(!show)}>{show?<EyeOff/>:<Eye/>}</button>
        </label>
        {message&&<p role="alert">{message}</p>}
        <Button type="submit" loading={pending} disabled={pending}>{register?'Buat akun':'Masuk'}</Button>
      </form>
      <p>{register?'Sudah':'Belum'} punya akun? <button disabled={pending} onClick={()=>{setRegister(!register);setMessage('');setShow(false)}}>{register?'Masuk':'Daftar'}</button></p>
    </div>
    <a href="/" className="back"><ArrowLeft/>Kembali ke beranda</a>
  </main>
}
