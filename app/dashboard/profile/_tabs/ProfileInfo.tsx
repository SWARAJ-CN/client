"use client"
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

export interface ProfileInfo {
  id: number;
  bio: string;
  fullName: string;
  mobile: string;
  email: string;
  location: string;
//   socialMedia: SocialMedia[];
}
const ProfileInfo = () => {

   const [userData,setUserData]=useState<ProfileInfo | null>(null)

      const fetchAuthorsTable = async () => {
        try {
          const data = await fetch("/api/user").then((res) => res.json());
          setUserData(data[0]);
          // console.log(data);
        } catch (error) {
          toast.error("Unstable internet!!");
        }
      };
    
      useEffect(() => {
        fetchAuthorsTable();
      }, []);

      console.log(userData);
      
  
    const profileInfo = {
      //   id:1,
      //   bio:'Hi, I’m Alec Thompson, Decisions: If you can’t decide, the answer is no. If two equally difficult paths, choose the one more painful in the short term (pain avoidance is creating an illusion of equality).',
      //   fullName:'Alec M. Thompson',
      //   mobile:'44 123 1234 123',
      //   email:'alecm@sammple.com',
      //   location:'United States',
        ScialMedia:[
            {icon:FaInstagram},
            {icon:FaFacebook},
            {icon:FaTwitter}
        ]
    }

  
  return (
    <div className="w-full min-h-screen  flex justify-center items-start">
      <div className=" w-full flex flex-col gap-[16px] bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 transition-all">
          <p className='text-[18px] font-extrabold text-gray-700'>Profile Information</p>
          <p className=' text-[12px] font-bold text-gray-400 max-w-[460px]'>
            {userData?.bio}
          </p>
          <hr className='border border-slate-50' />
          <div className='max-w-[181.5px] min-h-[162px] gap-[18px] flex flex-col'>
             <p className='text-[12px] font-extrabold'>
                Full Name : 
                <span className='text-gray-500 font-bold'>{" "} {userData?.fullName}</span>
             </p>
              <p className='text-[12px] font-extrabold'>
                Mobile : 
                <span className='text-gray-500 font-bold'>{" "}{userData?.mobile}</span>
             </p>
             <p className='text-[12px] font-extrabold'>
                Email : 
                <span className='text-gray-500 font-bold'>{" "}{userData?.email}</span>
             </p>
             <p className='text-[12px] font-extrabold'>
                Location : 
                <span className='text-gray-500 font-bold'>{" "}{userData?.location}</span>
             </p>
             <p className='text-[12px] font-extrabold flex flex-row gap-3 items-center'>
                Social Media  {" "} :
                { profileInfo.ScialMedia?.map((item,idx)=>(
                 <item.icon key={idx}/>
                ))}
             </p>
          </div>
      </div>
      </div>
  );
};

export default ProfileInfo;