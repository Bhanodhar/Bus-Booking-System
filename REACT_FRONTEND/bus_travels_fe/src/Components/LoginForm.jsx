// import React,{useState} from 'react'
// import axios from 'axios'

// const LoginForm = ({OnLogin}) => {
//     const[form,setForm] = useState(
//         {
//             username:'', password:''
//         })

//         const[message, setMessage] = useState('')

//         const handleChange = (e) =>{
//             setForm({...form, [e.target.name]: e.target.value})
//         }

//         const handleSubmit =async (e)=> {
//             e.preventDefault()
//             try {
//                 const response = await axios.post('http://localhost:8000/api/login/', form);
//                 setMessage('Login Successful') 
                
//                 if(OnLogin){
//                     OnLogin(response.data.token, response.data.user_id)
//                 }
//             } 
//             catch (error) {
//                 setMessage(`Login Failed: ${JSON.stringify(error.response?.data)}`);

//             }
//         }

        
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <div>
//             <label>Username</label>
//             <input type='text' name='username' value={form.username} onChange={handleChange} /> <br />
//             <label>Password</label>
//             <input type='password' name='password' value={form.password} onChange={handleChange} /> <br />
//             <button type='submit'>Login</button>
//          {message && <p>{message}</p>}
//         </div>

//       </form>
//     </div>
//   )
// }

// export default LoginForm
