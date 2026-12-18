import React from 'react'
import {useNavigate} from 'react-router-dom'
function ErrorPage() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>404 Page Not Found Error</h1>
      <button onClick={()=>{navigate("/home")}}>goback</button>
    </div>
  )
}

export default ErrorPage
