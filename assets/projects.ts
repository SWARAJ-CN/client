// table  screen projects datas

import type { StaticImageData } from "next/image"

import dummy from './author1.jpg'

interface Member {
    id: number,
    name: string,
    avatar: StaticImageData
}

interface Projects {
    id: number,
    logo: StaticImageData,
    company: string,
    members: Member[],
    budget: number,
    completion: number
}

export const projects: Projects[] = [
    {
        id: 1,
        logo: dummy,
        company: "Chakra Soft UI Version",
        members: [
            {
                id: 1,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 2,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 3,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 4,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 5,
                name: 'abc',
                avatar: dummy
            },
        ],
        budget: 14000,
        completion: 60
    },
    {
        id: 2,
        logo: dummy,
        company: "Add Progress Track",
        members: [
            {
                id: 1,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 2,
                name: 'abc',
                avatar: dummy
            }
        ],
        budget: 3000,
        completion: 10
    },
    {
        id: 3,
        logo: dummy,
        company: "Fix Platform Errors",
        members: [
            {
                id: 1,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 2,
                name: 'abc',
                avatar: dummy
            }
        ],
        budget: 0,
        completion: 100
    },
    {
        id: 4,
        logo: dummy,
        company: "Launch our Mobile App",
        members: [
            {
                id: 1,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 2,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 3,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 4,
                name: 'abc',
                avatar: dummy
            },
        ],
        budget: 32000,
        completion: 100
    },
    {
        id: 5,
        logo: dummy,
        company: "Add the New Pricing Page",
        members: [
            {
                id: 1,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 2,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 3,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 4,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 5,
                name: 'abc',
                avatar: dummy
            },
        ],
        budget: 400,
        completion: 25
    },
    {
        id: 6,
        logo: dummy,
        company: "Redesign New Online Shop",
        members: [
            {
                id: 1,
                name: 'abc',
                avatar: dummy
            },
            {
                id: 2,
                name: 'abc',
                avatar: dummy
            },
        ],
        budget: 7600,
        completion: 40
    },
]