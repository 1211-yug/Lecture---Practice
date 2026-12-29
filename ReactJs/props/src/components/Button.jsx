import React from 'react'

const Button = (props) => {

  return (
    <div>
      {/* <button>{props.value}</button> */}
      <ul>
        <li>name = {props.value.name}</li>
        <li>email = {props.value.email}</li>
        <li>age = {props.value.age}</li>
        <li>phone = {props.value.phone}</li>
      </ul>
    </div>
  )
}

export default Button
