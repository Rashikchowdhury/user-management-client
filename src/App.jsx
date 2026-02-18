import { use, useState } from 'react'
import './App.css'

const userPromise = fetch('http://localhost:3123/users').then(res => res.json())

function App() {
  const InitialUsers = use(userPromise)
  const [users, setUsers] = useState(InitialUsers)

  const handleOnSubmit = (e) => {
    e.preventDefault()
    const name = e.target.name.value
    const email = e.target.email.value

    const user = { name, email }

    fetch("http://localhost:3123/users", {
      method: "POST",
      headers: {
        'Content-Type': "application/json",
      },
      body: JSON.stringify(user)
    })
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        e.target.reset()
      })
  }

  return (
    <>
      <h1>User management application</h1>

      <form onSubmit={handleOnSubmit}>
        <input type="text" name="name" id=" " placeholder='name' />
        <br />
        <input type="email" name="email" id="" placeholder='email' />
        <br />
        {/* <input type="submit" value="submit" /> */}
        <button type='submit'>Submit</button>
      </form>

      <div>
        {
          users.map(user => (
            <li key={user.id}>{user.name}</li>
          ))
        }
      </div>
    </>
  )
}

export default App
