import { Key, LayoutDashboard, User, UserRoundKey } from 'lucide-react'
import logo from './logo.png'
import wave from './wave.png'
import dashHero from './dashhero.png'
import usergroup from './userGroup.jpg'
import dummy from './author1.jpg'

export const asset = { 
 logo,wave,dashHero,
 usergroup,dummy
}

export const register_menus = [
    {
      icons :LayoutDashboard,
      name:'Dashboard'
    },
    {
      icons :User,
      name:'profile'
    },
    {
      icons :UserRoundKey,
      name:'Sign up'
    },
    {
      icons :Key,
      name:'sign in'
    },
]

