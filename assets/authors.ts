import type { StaticImageData } from 'next/image'
import esthera from './author1.jpg'
import alexa from './author2.png'
import lauren from './author3.png'
import freduardo from './author4.png'
import daniel from './author5.png'
import mark from './author6.png'

interface Author {
    id:number,
    name:string,
    email:string,
    position:string,
    department:string,
    status:boolean,
    employed:string,
    image:StaticImageData,

}

export const authors: Author[] = [
    {
        id:1,
        name:"Esthera Jackson",
        email:'esthera@simmmple.com',
        position:'Manager',
        department:'Organization',
        status:true,
        employed:"14/06/21",
        image:esthera
    },
    {
        id:2,
        name:"Alexa Liras",
        email:'alexa@simmmple.com',
        position:'Programmer',
        department:'Developer',
        status:false,
        employed:"14/06/21",
        image:alexa
    },
    {
        id:3,
        name:"Laurent Michael",
        email:'laurent@simmmple.com ',
        position:'Executive',
        department:'Projects',
        status:true,
        employed:"14/06/21",
        image:lauren
    },
    {
        id:4,
        name:"Freduardo Hill",
        email:'freduardo@simmmple.com',
        position:'Manager',
        department:'Organization',
        status:true,
        employed:"14/06/21",
        image:freduardo
    },
    {
        id:5,
        name:"Daniel Thomas",
        email:'daniel@simmmple.com ',
        position:'Programmer',
        department:'Developer',
        status:false,
        employed:"14/06/21",
        image:daniel
    },
    {
        id:3,
        name:"Mark Wilson",
        email:'mark@simmmple.com ',
        position:'Designer',
        department:'UI/UX Design',
        status:false,
        employed:"14/06/21",
        image:mark 
    },
]