import React, { useEffect, useState } from 'react'
import api from '../../api'
import axios from 'axios'
import { Link } from 'react-router-dom'
function Update  ()  {
    const [user , setUser] = useState({
        name:'',
        email:'',
        password:'',
        phone:'',
        address:'',
        avatar:'',
        country:'',
        level:0
    })
    const [errors,setErrors] = useState({})
    const [file , setFile] = useState([])
    useEffect(()=>{
        const local = localStorage.getItem('tokenmember')
        if(local){
            const dataToken = JSON.parse(local)
            const userToken = dataToken.user
            // console.log(userToken)
            if(userToken){
                setUser({
                    name:userToken.name,
                    email:userToken.email,
                    password:userToken.password,
                    phone:userToken.phone,
                    address:userToken.address,
                    country:userToken.country,
                    avatar:userToken.avatar
                })
            }
        }

    },[])

    const handleChange = (e) => {
     const nameInput = e.target.name
     const valueInput = e.target.value

     setUser(state =>({...state, [nameInput]:valueInput }))
    }

    const handleInpuFile = (e) =>{
        const file = e.target.files[0]
        if(file){
            setFile(file)
        }
    }

    const handleSubmit = (e) =>{
            e.preventDefault()
            // alert(1111)

    const dataToken = localStorage.getItem('tokenmember')
    const userToken = JSON.parse(dataToken)
    const id_user = userToken.user.id 
    const accessToken = userToken.token

    console.log(accessToken)
    
    let config = {
				headers : {
					'Authorization' :'Bearer ' + accessToken ,
				    // 'Content-Type': 'application/x-www-form-urlencoded',
					'accept':'application/json'
				}}
    const formData = new FormData()
    formData.append('name' , user.name)
    formData.append('email' , user.email)
    formData.append('phone' , user.phone)
    formData.append('address' , user.address)
    formData.append('country' , user.country)
    formData.append('password' , user.password)
    formData.append('level' , 0 )
    formData.append('avatar' , file)
    
    api.put(`/member/update/${id_user}` , formData , config)
    .then((res) => {
    console.log(res.data);

    if (res.data.errors) {
        setErrors(res.data.errors);
    } else {
        localStorage.setItem('tokenmember', JSON.stringify({
                token: userToken.token,
                user: res.data
              }));
        alert('Cập nhật thành công');
    }
})

    }

    
  return (
   <div 
         style={{ 
           display: 'flex', 
           justifyContent: 'center', 
           alignItems: 'center', 
           height: '100vh', 
           backgroundColor: '#f8f9fa' 
         }}
       >
         <div className="register-box" style={{ width: "600px" , height:"740px" }} >
           <div className="logo" style={{ textAlign: 'center', marginBottom: '20px' , }}>
             <img src="https://img.icons8.com/color/96/000000/add-user-group-man-man.png" alt="Logo"/>
             <h3 className="text-success">Update User !!</h3>
           </div>
           <form onSubmit={handleSubmit}>
             <div className="mb-3">
               <label htmlFor="name" className="form-label">Full Name</label>
               <input type="text" className="form-control" id="name" name="name" placeholder="Enter full name" onChange={handleChange}/>
             </div>
             <div className="mb-3">
               <label htmlFor="email" className="form-label">Email address</label>
               <input type="email" className="form-control" name="email" id="email" placeholder="Enter email" onChange={handleChange}/>
             </div>
             <div className="mb-3">
               <label htmlFor="password" className="form-label">Password</label>
               <input type="password" className="form-control" id="password" name="password" placeholder="Password" onChange={handleChange}/>
             </div>
             <div className="mb-3">
               <label htmlFor="phone" className="form-label">phone</label>
               <input type="phone" className="form-control" id="phone" name="phone" placeholder="Phone" onChange={handleChange}/>
             </div>
             <div className="mb-3">
               <label htmlFor="country" className="form-label">Country</label>
               <input type="text" className="form-control" id="country" name="country" placeholder="Country" onChange={handleChange}/>
             </div>
             <div className="mb-3">
               <label htmlFor="address" className="form-label">Address</label>
               <input type="text" className="form-control" id="address" name="address" placeholder="Address" onChange={handleChange}/>
             </div>
             <div className="mb-3">
               <label htmlFor="avatar" className="form-label">Avatar</label>
               <input type="file" className="form-control" id="avatar"  name="avatar" placeholder="avatar" onChange={handleInpuFile}/>
             </div>
        
             <button type="submit" className="btn btn-success w-100">Register</button>
             <p className="mt-3 text-center">
              
             </p>
           </form>
         </div>
       </div>
    

    
    
  )
}

export default Update
