import React, { useEffect } from 'react';
import '../../../public/assets/css/style.css';
import TopHeader from '../../components/layout/TopHeader/TopHeader';
import Sidebar from '../../components/layout/Sidebar/Sidebar';
import Tabcontent from './components/Tabcontent';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Dashboard() {
  const { user } = useAuth();

  return (

      
<>
  <div className="main-wrapper">
        <TopHeader/>
        <Sidebar/>
        <Tabcontent/>
  </div>
  
</>

  );
}   