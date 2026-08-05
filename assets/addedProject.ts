
//project  for dash

import dummy from './author3.png'

import type { StaticImageData } from "next/image"

interface Member {
    id:number,
    name:string,
    avatar:StaticImageData,
}

interface Project {
    id:number,
    title:string,
    description:string,
    members:Member[]
}


export const Project:Project[]=[
    {
        id:1,
        title:'Modern',
        description:'As Uber works through a huge amount of internal management turmoil.',
        members:[
            {
                id:1,
                name:'abc',
                avatar:dummy
            },
            {
                id:2,
                name:'abc',
                avatar:dummy
            },
            {
                id:3,
                name:'abc',
                avatar:dummy
            },
            {
                id:4,
                name:'abc',
                avatar:dummy
            },
        ]
    },
    {
        id:2,
        title:'Scandinavian',
        description:'Music is something that every person has his or her own specific opinion about.',
        members:[
            {
                id:1,
                name:'abc',
                avatar:dummy
            },
            {
                id:2,
                name:'abc',
                avatar:dummy
            },
            {
                id:3,
                name:'abc',
                avatar:dummy
            },
            {
                id:4,
                name:'abc',
                avatar:dummy
            },
        ]
    }, 
    {
        id:3,
        title:'Minimalist',
        description:'Different people have different taste, and various types of music.',
        members:[
            {
                id:1,
                name:'abc',
                avatar:dummy
            },
            {
                id:2,
                name:'abc',
                avatar:dummy
            },
            {
                id:3,
                name:'abc',
                avatar:dummy
            },
            {
                id:4,
                name:'abc',
                avatar:dummy
            },
        ]
    }, 
]