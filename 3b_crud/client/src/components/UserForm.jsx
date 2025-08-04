import axios from 'axios' 
import { useState } from 'react'

const UserForm = () =>{
    const [user , setUser] = useState({name: '', email:''})

    const handleChange = e => setUser({...user, [e.target.name] : e.target.value})

    const handleSubmit = async e =>{
        e.preventDefault();
        const res = await axios.post('http://localhost:5000/api/users', user)
        setUser({name:'', email:''})
        alert(res.data.message)
    }
    return(
        <form onSubmit={handleSubmit}>
            <input type="text" value={user.name} onChange={handleChange} name="name" placeholder='Enter your name'/>
            <input type="text" value={user.email} onChange={handleChange} name="email" placeholder='Enter your email' />
            <button type="submit">ADD USER</button>
        </form>
    )
}

export default UserForm