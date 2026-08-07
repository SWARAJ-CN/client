import { Plus } from 'lucide-react';
import Image from 'next/image';

const projectsData = [
  {
    id: 1,
    projectNumber: 'Project #1',
    title: 'Modern',
    description: 'As Uber works through a huge amount of internal management turmoil.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600',
    team: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
    ],
  },
  {
    id: 2,
    projectNumber: 'Project #2',
    title: 'Scandinavian',
    description: 'Music is something that every person has his or her own specific opinion about.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600',
    team: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
    ],
  },
  {
    id: 3,
    projectNumber: 'Project #3',
    title: 'Minimalist',
    description: 'Different people have different tastes, and various types of music.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600',
    team: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
    ],
  },
];

const Projects = () => {
  return (
    <div className="w-full min-h-screen flex justify-center items-start">
      <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 transition-all">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800">Projects</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">Architects design houses</p>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
         
          {projectsData.map((project) => (
            <div key={project.id} className="flex flex-col justify-between group">
              <div>
              
                <div className="relative overflow-hidden rounded-2xl aspect-[16/10] mb-4 bg-slate-100">
                  <Image
                    src={project.image}
                    fill
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                </div>

                
                <span className="text-xs text-slate-400 font-medium block mb-1">
                  {project.projectNumber}
                </span>
                <h3 className="text-base font-bold text-slate-800 mb-2">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6 line-clamp-2">
                  {project.description}
                </p>
              </div>

             
              <div className="flex items-center justify-between pt-2">
                <div className="relative flex -space-x-2 overflow-hidden">
                  {project.team.map((avatar, idx) => (
                    <Image
                      key={idx}
                      src={avatar}
                       width={20}
                       height={20}
                      alt="Team member"
                      className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover"
                    />
                  ))}
                </div>
                <button className="text-[11px] font-bold text-teal-400 hover:text-teal-500 uppercase tracking-wider px-3.5 py-1.5 rounded-lg border border-teal-200 hover:border-teal-400 transition-all">
                  View All
                </button>
              </div>
            </div>
          ))}

          
          <div className="border border-dashed border-slate-200 hover:border-teal-400 rounded-2xl flex flex-col items-center justify-center p-6 min-h-[260px] cursor-pointer group transition-all bg-slate-50/50 hover:bg-white">
            <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Plus/>
            </div>
            <span className="text-sm font-bold text-slate-600 group-hover:text-teal-500 transition-colors">
              Create a New Project
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;