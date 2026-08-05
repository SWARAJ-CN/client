

interface Profile  {
   id:number,
   description:string,
   fullName:string,
   mobile:number,
   email:string,
   location:string,
   socialmedia:string[],
}

export const user1: Profile = {
    id:1,

    description:"Hi, I’m Alec Thompson, Decisions: If you can’t decide, the answer is no. If two equally difficult paths, choose the one more painful in the short term (pain avoidance is creating an illusion of equality).",

    fullName:'Alec M. Thompson',
    mobile:441231234123,
    email:"alecthompson@gmail.com",
    location:'United States',
    socialmedia:['www.facebook.com','www.x.com','www.instagram.com']
}