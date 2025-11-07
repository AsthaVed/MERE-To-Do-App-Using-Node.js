import { Navigate } from "react-router-dom"

export default function Protected({children}) {
    if(!localStorage.getItem('login')){
        return <Navigate to="/login" replace />   //replace ka use history me main krne k liye krte h
    }
  return children
}