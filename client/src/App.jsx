import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Writearticles from './pages/Writearticles';
import Blogtitles from './pages/Blogtitles';
import Layout from './pages/Layout';
import Generateimages from './pages/Generateimages';
import Removebackground from './pages/Removebackground';
import Removeobjects from './pages/Removeobjects';
import Reviewresumes from './pages/Reviewresumes';
import Community from './pages/Community';
import { useAuth } from '@clerk/clerk-react';
import { useEffect } from 'react';

const App = () => {

const {getToken}= useAuth()
useEffect(()=>{
getToken().then((token)=>console.log(token));
},[])


  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/ai' element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path='writearticles' element={<Writearticles />} />
        <Route path='blogtitles' element={<Blogtitles />} />
        <Route path='generateimages' element={<Generateimages />} />
        <Route path='removebackground' element={<Removebackground />} />
        <Route path='removeobjects' element={<Removeobjects />} />
        <Route path='reviewresumes' element={<Reviewresumes />} />
        <Route path='community' element={<Community />} />
      </Route>
    </Routes>
  );
};

export default App;
