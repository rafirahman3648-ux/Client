import { useEffect, useState } from 'react'
import type { Project } from '../types'
import { Loader2Icon, Plug2Icon, TrashIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import { toast } from 'sonner'
import api from '@/configs/axios'
import { authClient } from '@/lib/auth-client'

const MyProjects = () => {
  const { data: session, isPending } = authClient.useSession()
  const [loading, setLoading] = useState(true)
  const [projects, setProjects] = useState<Project[]>([])
  const navigate = useNavigate()


const fetchProjects = async () => {
  try {
    const {data} = await api.get('/api/user/projects')
    setProjects(data.project)
    setLoading(false)

  } catch (error: any) {
    console.log(error);
    toast.error(error?.response?.data?.message || error.message)
  }
}


const deleteProject = async (projectsId: string) => {
     try{
      const confirm = window.confirm('Are you sure you want to delete this project?')
      if(!confirm)return;
      const {data} = await api.delete(`/api/project/${projectsId}`)
       toast.success(data.message);
       fetchProjects()
     } catch (error: any) {
      console.log(error);
       toast.error(error?.response?.data?.message || error.message)
     }
}


useEffect(() => {
  if (session?.user && !isPending) {
    fetchProjects();
  } else if (!isPending && !session?.user) {
    navigate('/');
    toast('Please login to view your projects');
  }
}, [session?.user, isPending, navigate]);



  return (
    <>
    <div className='px-4 md:px-16 lg:px-24 xl:px-32'>
      {loading ? (
        <div className='flex items-center justify-center h-[80vh]'>
          <Loader2Icon className='w-7 h-7 animate-spin text-indigo-200' />
        </div>
      ) : projects.length > 0 ? (
        <div className='py-10 min-h-[80vh]'>
          <div className='flex items-center justify-between mb-12'>
            <h2 className='text-2xl font-medium text-white'>My Projects</h2>
            <button
              className='flex items-center gap-2 text-white px-3 sm:px-6 py-1 sm:py-2 rounded bg-gradient-to-bl from-indigo-500 to-indigo-600 hover:opacity-90 active:scale-95 transition-all'
              onClick={() => navigate('/')}
            >
              <Plug2Icon size={18} />Create New
            </button>
          </div>

          <div className='flex flex-wrap gap-3.5'>
            {projects.map((project) => (
              <div
                key={project.id}
                onClick={() => navigate(`/projects/${project.id}`)}
                className='relative group w-72 max-sm:mx-auto cursor-pointer bg-gray-900/60 border border-gray-700 rounded-lg overflow-hidden shadow-md group-hover:shadow-indigo-700/30 group-hover:border-indigo-800/80 transition-all duration-300'
              >
                <div className='relative w-full bg-gray-900 overflow-hidden border-b border-gray-800 h-64'>
                  {project.current_code ? (
                    <iframe
                      srcDoc={project.current_code}
                      className='absolute top-0 left-0 w-full h-full pointer-events-auto'
                      sandbox='allow-scripts allow-same-origin'
                    />
                  ) : (
                    <div className='flex items-center justify-center h-full text-gray-500'>
                      <p>No Preview</p>
                    </div>
                  )}
                </div>

                <div className='p-4 text-white bg-gradient-to-t from-transparent group-hover:from-indigo-950 to-transparent transition-colors'>
                  <div className='flex items-start justify-between'>
                    <h2 className='text-lg font-medium line-clamp-2'>{project.name}</h2>
                    <button className='px-2.5 py-0.5 mt-1 ml-2 text-xs bg-gray-800 border border-gray-700 rounded-full'>Website</button>
                  </div>
                  <p className='text-gray-400 mt-1 text-sm line-clamp-2'>{project.initial_prompt}</p>

                  <div onClick={(e) => e.stopPropagation()} className='flex justify-between items-center mt-6'>
                    <span className='text-sm text-gray-500'>{new Date(project.createdAt).toLocaleDateString()}</span>
                    <div className='flex gap-2'>
                      <button
                        onClick={() => navigate(`/preview/${project.id}`)}
                        className='px-2 py-0 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md transition-all active:scale-95'
                      >
                        Preview
                      </button>
                      <button
                        onClick={() => navigate(`/projects/${project.id}`)}
                        className='px-5 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-md transition-all active:scale-95'
                      >
                        Open
                      </button>
                    </div>
                  </div>
                </div>
                   <div onClick={e=>e.stopPropagation()}>
                     <TrashIcon 
                     onClick={()=>deleteProject(project.id)}
                     className="absolute top-3 right-3 w-5 h-5 text-red-500 hover:text-red-600 transition-colors cursor-pointer" />

                   </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className='flex flex-col items-center justify-center h-[80vh]'>
          <h1 className='text-3xl font-semibold text-gray-300'>You have no projects yet!</h1>
          <button
            onClick={() => navigate('/')}
            className='text-white px-5 mt-5 py-2 rounded-md bg-indigo-500 hover:bg-indigo-600 active:scale-95 transition-all'
          >
            Create New
          </button>
        </div>
      )}
    </div>
    <Footer/>
    </>
  )
}

export default MyProjects


