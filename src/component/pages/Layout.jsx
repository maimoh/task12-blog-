import React from 'react';
import Footer from '../Footer/Footer';
import Navbar from '../Navbar/Navbar';
import data from "../../data/data.json";
import { Outlet } from "react-router";

export default function Layout() {
    const { posts, categories, siteInfo } = data;
 
  return (
    <div>
        <Navbar site={siteInfo} onSearch={() => searchRef.current?.focus()}/>
        <Outlet/>
      <Footer site={siteInfo} categories={categories} />
      
    </div>
  )
}
