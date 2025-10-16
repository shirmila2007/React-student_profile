import React from 'react'
import { Link } from 'react-router-dom'

export default function Profile() {
  return (
    <div>
      <p>Thanushika <Link to="/thanushika"><button>View profile</button></Link></p>
      <p>Tharani <Link to="/tharani"><button>View profile</button></Link></p>
      <p>Shirmila <Link to="/shirmila"><button>View profile</button></Link></p>
    </div>
  )
}
