import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

function About() {
  const navigate=useNavigate()
  useEffect(()=>{
    setTimeout(()=>{
      navigate("/")
    },5000)
  }, [])
  return (
    <div>
        <h2>About Page</h2>
        {/* <a href='/home'>Go to Home</a> */}
        <Link to='/'>Go to Home</Link>
    </div>
  )
}

export default About