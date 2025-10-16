import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Profile from './profile'
import Thanushikha from './thanushikha'
import Tharani from './tharani'
import Shirmila from './shirmila'

export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Profile />} />
        <Route path="/thanushika" element={<Thanushikha />} />
        <Route path="/tharani" element={<Tharani />} />
        <Route path="/shirmila" element={<Shirmila />} />
      </Routes>
    </div>
  )
}
