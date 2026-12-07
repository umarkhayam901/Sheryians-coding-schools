import React from 'react'

const Card = (props) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-5 m-3 border">
      <h1 className="text-xl font-bold text-gray-800">
        {props.users}
      </h1>
    </div>
  )
}

export default Card