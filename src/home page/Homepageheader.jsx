import React from 'react'
import Homepagenavbar from './Homepagenavbar'

const Homepageheader = () => {
  return (
    <>
    <Homepagenavbar/>
    <div className=' w- h-screen bg-[rgb(17,17,17)] flex items-center'>
      <div className='profile w-50 h-50 rounded-full absolute left-100 bg-amber-50'>

      </div>


    </div>
    </>
  )
}

export default Homepageheader