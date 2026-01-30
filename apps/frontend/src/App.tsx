import React, { useEffect } from 'react'
import { useNotifications } from './notifications/useNotifications'

function App() {

  const notifications = useNotifications("123");

  useEffect(()=>{

    console.log("notifications", notifications);
  },[notifications])


  return (
    <div>App</div>
  )
}

export default App