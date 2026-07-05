import React, {useContext} from 'react'
import UserContext from '../Context/userContext'

function Profile() {
  const {user} = useContext(UserContext)
  if(!user) return (
    <>
      <div>Profile</div>
      <h1>Please Login</h1>
    </>
  )
  return (
    <>
      <div>Profile</div>
      <h1>Welcome {user.username} </h1>
      <h2>Password : {user.password}</h2>
    </>
  )
}

export default Profile