import React, { useContext, useState } from 'react';
import NavBar from './components/NavBar';
import './App.css';
import DetailSong from './components/DetailSong';
import ListSong from './components/ListSong';
import { Songs } from './context';
import DataSongs from './data/songs.json'
import Playing from './components/Playing';
function App() {
 
  const [song,Setsong]= useState(DataSongs[0])
  const handleSetSong=(idSong)=>{
   const song= DataSongs.find(song=>song.id===idSong)
   if(!song) {
    Setsong(DataSongs[0])
  }
  else{
    Setsong(song)
  }
  }
  return (
    <div className="">
  <Songs.Provider value={{DataSongs,song,handleSetSong}}>
      <NavBar/>
    <div className='grid grid-cols-3 bg-slate-700 h-screen-navbar-player overflow-hidden' >
      <DetailSong/>
      <ListSong/>
    </div>
    <Playing/>
  </Songs.Provider>
    </div>
    
  );
}

export default App;
