import React from 'react'
import Button from './Button'

const Card = () => {

        const profile = {
        name:"Yug",
        email:"yug12@gmail.com",
        age:"20",
        phone:"1234567890"
    }

  return (
    <div>
        <h1>This is card components</h1>
      <Button value={profile}/>
    </div>
  )
}

export default Card
