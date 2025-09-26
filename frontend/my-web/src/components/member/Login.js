import React, { useState } from 'react'
import api from '../../api';
import { Link, useNavigate } from 'react-router-dom';
 function Login  ()  {
    const [inputs,setInputs] = useState({ email: '', password: '' ,level:0});
    
    const [errors , setErrors] = useState({})
    const navigate = useNavigate()

  const handleChange = (e) => {
    const nameInput = e.target.name
    const valueInput = e.target.value
    setInputs(state =>({...state, [nameInput]:valueInput }))
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    // alert(1111)

         const dataset ={
        email: inputs.email,
        password: inputs.password,
			}

             api.post('/member/login' , dataset )
             .then((res) => {
                console.log( res.data)
                setInputs(res.data)
                if(res.data.errors){
                    setErrors(res.data.errors)
                }else {
                    alert('thành công')
                    localStorage.setItem("tokenmember" , JSON.stringify(res.data))
                    navigate('/')
                  }
              })
              .catch(err =>(console.log(err)))
        }
  return (
    <div >
      <section id="form">
		<div class="container">
			<div class="row">
				<div class="col-sm-4 col-sm-offset-1">
					<div class="login-form">
						<h2>Login to your account</h2>
						<form action="#" onSubmit={handleSubmit}>
							<input type="email" placeholder="Email Address" name="email" id="email" onChange={handleChange}/>
              <input type="password" placeholder="password" id="password" name="password" onChange={handleChange}/>
							<span>
								<input type="checkbox" class="checkbox"/> 
								Keep me signed in
							</span>
							<button type="submit" class="btn btn-default">Login</button>
              <p className="mt-3 text-center">
            Don't have an account? <Link to={"/register"}  href="" className="text-success">Register</Link>
          </p>
						</form>
					</div>
				</div>

			</div>
		</div>
	</section>
    </div>
  )
}

export default Login
