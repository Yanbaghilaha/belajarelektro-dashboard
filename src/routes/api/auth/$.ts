import {createFileRoute} from '@tanstack/react-router'
import {handleAuth} from '../../../auth.server'

export const Route=createFileRoute('/api/auth/$')({
  server:{handlers:{GET:handleAuth,POST:handleAuth}}
})
