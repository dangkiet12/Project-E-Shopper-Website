import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api, { imageUrl } from '../../api'

function Blog ()  {
  const [blogs ,setBlogs] = useState([])
  const navigate = useNavigate()
  
  useEffect(()=>{
    api.get(`/blog/list`)
    .then((res) =>{
      console.log(res)
      setBlogs(res.data)
    })
    .catch(err =>(console.log(err)))
  },[])

  return (
<div className="col-sm-9">
  <div className="blog-post-area" style={{ margin: "40px 0" }}>
    <h2 className="title text-center" style={{ fontSize: "28px", marginBottom: "30px", fontWeight: "bold" }}>
      Latest From our Blog
    </h2>

    {blogs.length > 0 && blogs.map(blog => (
      <div 
        className="single-blog-post" 
        key={blog.id}
        style={{
          marginBottom: "50px",
          border: "1px solid #eee",
          padding: "20px",
          borderRadius: "6px",
          background: "#fff",
          transition: "all 0.3s ease"
        }}
        onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)"}
        onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
      >
        <h3 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "15px" }}>
          {blog.title}
        </h3>

        <div className="post-meta" style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", fontSize: "14px", color: "#777" }}>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", gap: "15px" }}>
            <li><i className="fa fa-user" style={{ color: "#f39c12" }}></i> Mac Doe</li>
            <li><i className="fa fa-clock-o" style={{ color: "#f39c12" }}></i> 1:33 pm</li>
            <li><i className="fa fa-calendar" style={{ color: "#f39c12" }}></i> DEC 5, 2013</li>
          </ul>
          <span>
            <i className="fa fa-star" style={{ color: "#f39c12" }}></i>
            <i className="fa fa-star" style={{ color: "#f39c12" }}></i>
            <i className="fa fa-star" style={{ color: "#f39c12" }}></i>
            <i className="fa fa-star" style={{ color: "#f39c12" }}></i>
            <i className="fa fa-star-half-o" style={{ color: "#f39c12" }}></i>
          </span>
        </div>

        <a href="">
          <img 
            src={`${imageUrl}/${JSON.parse(blog.image)[0]}`} 
            alt={blog.title} 
            style={{ width: "100%", height: "350px", objectFit: "cover", marginBottom: "15px", borderRadius: "5px" }}
          />
        </a>

        <p style={{ fontSize: "15px", lineHeight: "1.6", marginBottom: "20px" }}>
          {blog.desciption}
        </p>

        <Link 
          to={`/blog/detail/${blog.id}`} 
          className="btn btn-primary"
          style={{
            background: "#f39c12",
            border: "none",
            padding: "10px 20px",
            fontSize: "14px",
            borderRadius: "20px",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={e => e.currentTarget.style.background = "#e67e22"}
          onMouseLeave={e => e.currentTarget.style.background = "#f39c12"}
        >
          Read More
        </Link>
      </div>
    ))}

    <div className="pagination-area" style={{ textAlign: "center", marginTop: "20px" }}>
      <ul className="pagination" style={{ display: "inline-flex", gap: "8px", listStyle: "none", padding: 0 }}>
        <li><a href="" style={{ padding: "8px 12px", border: "1px solid #ddd", borderRadius: "4px", background: "#f39c12", color: "#fff" }}>1</a></li>
        <li><a href="" style={{ padding: "8px 12px", border: "1px solid #ddd", borderRadius: "4px", color: "#333" }}>2</a></li>
        <li><a href="" style={{ padding: "8px 12px", border: "1px solid #ddd", borderRadius: "4px", color: "#333" }}>3</a></li>
        <li><a href="" style={{ padding: "8px 12px", border: "1px solid #ddd", borderRadius: "4px", color: "#333" }}><i className="fa fa-angle-double-right"></i></a></li>
      </ul>
    </div>
  </div>
</div>

  )
}

export default Blog
