import React, { useContext } from 'react'
import { Songs } from '../context';
export default function DetailSong() {
  const {song} = useContext(Songs)
  return (
    <div className='col-span-1 p-3'>
     <h2 className='text-cyan-300 font-bold'>Now Playing</h2>
     <h2 className='text-neutral-400 text-xl'>
    
{song.name}
     </h2>
       <div className='w-[240px] m-auto mt-10'>
        <img src={song.links.images[0].url} alt='avatar' className='w-full m-auto'/>
      </div>
      <div className='flex justify-evenly items-center'>
        <img src={song.links.images[1].url} className='w-[70px] rounded-full' alt='avatar'/>
        <span className='text-xl text-white'>{song.author}</span>
      </div>
    </div>
  )
}
