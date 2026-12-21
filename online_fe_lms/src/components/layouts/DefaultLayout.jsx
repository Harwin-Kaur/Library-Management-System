import React from 'react';
import { Header } from './Header';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

export const DefaultLayout = ({children}) => {
  return (
    <div>
        <Header />

        <main className="main"></main>

        <Outlet/>
        <Footer />
      
    </div>
  )
}

export default DefaultLayout
