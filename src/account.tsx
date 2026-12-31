import {createAuthClient} from 'better-auth/react'
import {LogOut,UserRound} from 'lucide-react'
import {useState} from 'react'

export const client=createAuthClient()

export function Account(){
  const {data}=client.useSession()
  const [error,setError]=useState(false)
  async function signOut(){
    try{
      const result=await client.signOut()
      if(result.error)throw result.error
      location.assign('/')
    }catch{setError(true)}
  }
  if(!data)return <a className="contact" href="/login"><UserRound/>Masuk</a>
  return <div className="account">
    <a href="/kalender" title={data.user.name}>{data.user.name}</a>
    <button onClick={signOut}><LogOut/>{error?'Coba lagi':'Keluar'}</button>
  </div>
}
