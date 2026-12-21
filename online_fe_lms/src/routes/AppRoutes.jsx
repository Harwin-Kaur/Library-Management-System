import React from 'react';
import { Route, Routes } from 'react-router-dom';
// import HomePage from '../pages/home/HomePage';
// import DashboardPage from '../pages/dashboard/DashboardPage';
import {HomePage, DashboardPage, SignUpPage, SignInPage, ForgetPasswordPage, BookLandingPage} from '../pages'
import DefaultLayout from '../components/layouts/DefaultLayout';
import { UserLayout } from '../components/layouts/UserLayout';

const AppRoutes = () => {
  return   (
   <Routes>
        <Route path="/" element={<DefaultLayout /> }>
        <Route index element={<HomePage />} />
        <Route path='signup' element={<SignUpPage />} />
        <Route path='login' element={<SignInPage />} />
        <Route path='forget-password' element={<ForgetPasswordPage />} />
        </Route>
        <Route path="/user" element={<UserLayout />} />
        <Route index element={<HomePage />} />
        <Route path="/books" element={<UserLayout />} />
      </Routes>
  )
}

export default AppRoutes
