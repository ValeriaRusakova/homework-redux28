import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { login, logout } from './store/userSlice'



function App() {
 const [inputName, setInputName] = useState("")
 const user = useSelector((state: any) => state.user)
 const dispatch = useDispatch()
  return (
    <>
      <div style={{ padding: "20px", border: "1px solid black" }}>
        <h2>Welcome, {user.name}!</h2>
        <input
          type="text"
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          placeholder="Enter your name"
        />
        <button onClick={() => dispatch(login(inputName))}>Login</button>
        <button onClick={() => {setInputName(""); dispatch(logout())}}>Logout</button>
      </div>
    </>
  )
}

export default App
