import React from 'react'
import Card from './Components/Card'


const App = () => {
  const users = ['umar','khayam','sarhan','jasim','asim','mishqat']
  return (
    <div>
      {users.map(function(elem){
        return <Card users={elem} />
      })}
   
    </div>
  )
}

export default 
App