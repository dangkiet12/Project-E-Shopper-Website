import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api, { imageUrl } from '../../api'
import Cmt from './Cmt'
import ListCmt from './ListCmt'

const Blogdetail = () => {
  let params = useParams()

  const [blogs, setBlogs] = useState(null) // để null
  const [idRely , setIdRely] = useState('')
	const [comment , setComment] = useState([])

  useEffect(() => {
    api.get('/blog/detail/' + params.id)
      .then((res) => {
        console.log(res.data)
        setBlogs(res.data)
        setComment(res.data.comments)
      })
      .catch(err => (console.log(err)))
  }, [params.id])

  if (!blogs) {
    return <div>Đang tải dữ liệu...</div>
  }

  function getCmt(dataCmt){
		console.log(dataCmt)
		setComment(dataCmt)
	}

  function getiId(id){
		console.log(id)
		setIdRely(id)
	}
  
  return (
    // <div className="d-flex">

    //   <div className="flex-grow-1 p-4">
    //     <h1 className="text-success">Blog Detail</h1>
    //     <div className="card shadow-sm mt-4">
    //       <div className="card-header bg-success text-white">Thông tin Blog</div>
    //       <div className="card-body">
    //         <table className="table table-striped">
    //           <thead>
    //             <tr>
    //               <th>id</th>
    //               <th>title</th>
    //               <th>image</th>
    //               <th>content</th>
    //               <th>desciption</th>
    //             </tr>
    //           </thead>
    //           <tbody>
    //             <tr>
    //               <td>{blogs.id}</td>
    //               <td>{blogs.title}</td>
    //               <td>
    //                 {blogs.image && JSON.parse(blogs.image).map((img, index) => (
    //                         <img
    //                             key={index}
    //                             src={`${imageUrl}/${img}`}
    //                             alt={`blog-${index}`}
    //                             style={{ width: "50px", height: "50px", marginRight: "10px" }}
    //                         />
    //                         ))}
    //               </td>
    //               <td>{blogs.content}</td>
    //               <td>{blogs.desciption}</td>
    //               <td>
    //                 <button className="btn btn-sm btn-warning me-2">Edit</button>
    //                 <button className="btn btn-sm btn-danger">Delete</button>
    //               </td>
    //             </tr>
    //           </tbody>
    //         </table>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    
			
			
		<div className="col-sm-9">
  <div className="blog-post-area">
    <h2 className="title text-center">Latest From our Blog</h2>
    <div className="single-blog-post">
      <h3>{blogs.title}</h3>
      <div className="post-meta">
        <ul>
          <li><i className="fa fa-user"></i> Mac Doe</li>
          <li><i className="fa fa-clock-o"></i> 1:33 pm</li>
          <li><i className="fa fa-calendar"></i> DEC 5, 2013</li>
        </ul>
        <span>
          <i className="fa fa-star"></i>
          <i className="fa fa-star"></i>
          <i className="fa fa-star"></i>
          <i className="fa fa-star"></i>
          <i className="fa fa-star-half-o"></i>
        </span>
      </div>
      <a href="#">
        <img src={`${imageUrl}/${JSON.parse(blogs.image)[0]}`} style={{height: "500px"}} alt="" />
      </a>
      <p style={{ margin: 0, padding: 0, textAlign: "left" }} >
        {blogs.desciption}
        </p> 
      <br />
      <p style={{ margin: 0, padding: 0, textAlign: "left" }}>
        {blogs.content}
        </p> 
      <br />
      
      <div className="pager-area">
        <ul className="pager pull-right">
          <li><a href="#">Pre</a></li>
          <li><a href="#">Next</a></li>
        </ul>
      </div>
    </div>
  </div>

  <div className="rating-area">
    <ul className="ratings">
      <li className="rate-this">Rate this item:</li>
      <li>
        <i className="fa fa-star color"></i>
        <i className="fa fa-star color"></i>
        <i className="fa fa-star color"></i>
        <i className="fa fa-star"></i>
        <i className="fa fa-star"></i>
      </li>
      <li className="color">(6 votes)</li>
    </ul>
    <ul className="tag">
      <li>TAG:</li>
      <li><a className="color" href="#">Pink <span>/</span></a></li>
      <li><a className="color" href="#">T-Shirt <span>/</span></a></li>
      <li><a className="color" href="#">Girls</a></li>
    </ul>
  </div>

  <div className="socials-share">
    <a href="#"><img src="images/blog/socials.png" alt="" /></a>
  </div>

  <div className="media commnets">
    <a className="pull-left" href="#">
      <img className="media-object" src="images/blog/man-one.jpg" alt="" />
    </a>
    <div className="media-body">
      <div className="blog-socials">
        <ul>
          <li><a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><i className="fa fa-facebook"></i></a></li>
          <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><i className="fa fa-twitter"></i></a></li>
          <li><a href="https://dribbble.com" target="_blank" rel="noopener noreferrer"><i className="fa fa-dribbble"></i></a></li>
          <li><a href="https://plus.google.com" target="_blank" rel="noopener noreferrer"><i className="fa fa-google-plus"></i></a></li>
        </ul>
        <Link to={"/blog"} className="btn btn-primary" href="#">Other Posts</Link>
      </div>
    </div>
  </div> 

  {/* <div className="response-area">
    <h2>3 RESPONSES</h2>
    <ul className="media-list">
      <li className="media">
        <a className="pull-left" href="#">
          <img className="media-object" src="images/blog/man-two.jpg" alt="" />
        </a>
        <div className="media-body">
          <ul className="sinlge-post-meta">
            <li><i className="fa fa-user"></i>Janis Gallagher</li>
            <li><i className="fa fa-clock-o"></i> 1:33 pm</li>
            <li><i className="fa fa-calendar"></i> DEC 5, 2013</li>
          </ul>
          <p>Lorem ipsum dolor sit amet...</p>
          <a className="btn btn-primary" href="#"><i className="fa fa-reply"></i>Replay</a>
        </div>
      </li>
      
    </ul>					
  </div> */}
  <ListCmt comments={comment} getId ={getiId} />

  {/* <div className="replay-box">
    <div className="row">
      <div className="col-sm-12">
        <h2>Leave a replay</h2>
        <div className="text-area">
          <div className="blank-arrow">
            <label>Your Name</label>
          </div>
          <span>*</span>
          <textarea name="message" rows="11"></textarea>
          <a className="btn btn-primary" href="#">post comment</a>
        </div>
      </div>
    </div>
  </div> */}
  <Cmt idBlog={blogs.id} getCmt={getCmt} replyToId={idRely} />
</div>
  )
}

export default Blogdetail
