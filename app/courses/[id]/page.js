'use client'
import { useParams } from 'next/navigation'
import React from 'react'

const page = () => {
   const {id} = useParams()
   console.log(id)
  return (
    <div>
        <h6 className='capitalize'>
            {id} Classroom
        </h6>
    </div>
  )
}

export default page