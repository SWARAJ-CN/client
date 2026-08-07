import { conversationsData } from '@/assets/coversation';
import Image from 'next/image';
import React from 'react';


const Conversations = () => {
  

  return (
    <div className="w-full h-full flex justify-center items-start">
      <div className="w-full h-full bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 transition-all flex flex-col justify-between">
        
       
        <h2 className="text-[18px] sm:text-2xl font-bold text-slate-800 mb-6">
          Conversations
        </h2>

        
        <div className="flex flex-col gap-5 w-full">
          {conversationsData.map((item) => (
            <div 
              key={item.id} 
              className="flex items-center justify-between gap-3 sm:gap-4 p-1 hover:bg-slate-50/60 rounded-xl transition-colors"
            >
         
              <div className="flex items-center gap-3.5 min-w-0">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover flex-shrink-0 shadow-sm"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm sm:text-base font-bold text-slate-800 truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 truncate">
                    {item.message}
                  </p>
                </div>
              </div>

              
              <button
               
                className="text-xs font-bold text-teal-400 hover:text-teal-500 uppercase tracking-wider px-2 py-1 transition-colors flex-shrink-0 focus:outline-none"
              >
                Reply
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Conversations;