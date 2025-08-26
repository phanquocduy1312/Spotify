import React, { useContext } from 'react'
import AudioPlayer from 'react-h5-audio-player'
import 'react-h5-audio-player/lib/styles.css';
import { Songs } from '../context';
export default function Playing() {
  const {song,handleSetSong} = useContext(Songs)
   console.log(song);
   const handleClickNext=()=>{
    handleSetSong(song.id+1)
   }
     const handleClickPrev=()=>{
    handleSetSong(song.id-1)
   }
  return (
    <div>
     
      
      <AudioPlayer src={song.url} 
      layout='stacked-reverse' 
      className='player-music' 
      showSkipControls={true} 
      showJumpControls={false} 
      onClickNext={handleClickNext} 
      onClickPrevious={handleClickPrev}/>
    </div>
  )
}
