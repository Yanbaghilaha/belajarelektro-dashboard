import {betterAuth} from 'better-auth'
import {getMigrations} from 'better-auth/db/migration'
import {DatabaseSync} from 'node:sqlite'
import {randomBytes} from 'node:crypto'
import {homedir} from 'node:os'
import {join} from 'node:path'
import {mkdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs'

// Keep credentials and the database outside the development server's file root.
const dir=join(homedir(),'.belajarelektro-dashboard')
mkdirSync(dir,{recursive:true,mode:0o700})
const key=join(dir,'session.key')
if(!existsSync(key))writeFileSync(key,randomBytes(48).toString('base64'),{mode:0o600,flag:'wx'})
const options={
  secret:readFileSync(key,'utf8'),
  baseURL:'http://localhost:5173',
  database:new DatabaseSync(join(dir,'accounts.sqlite')),
  emailAndPassword:{enabled:true},
}
const auth=betterAuth(options)
const ready=getMigrations(options).then(m=>m.runMigrations())
export async function handleAuth({request}:{request:Request}){
  await ready
  return auth.handler(request)
}
