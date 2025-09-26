import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api'

function Cmt({ idBlog, replyToId, getCmt }) {
  const navigate = useNavigate()
  const [comment, setComment] = useState('')
  const [errors, setErrors] = useState('')

  const handleClick = (e) => {
    e.preventDefault()
    const tokenData = JSON.parse(localStorage.getItem('tokenmember'))
    if (!tokenData) {
      alert('Vui lòng login')
      navigate('/login')
      return
    }

    if (!comment.trim()) {
      setErrors('Vui lòng nhập bình luận')
      return
    }

    setErrors('')

    const config = {
      headers: {
        Authorization: 'Bearer ' + tokenData.token,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    }

    const data = {
      comment: comment.trim(),
      id_blog: idBlog,
      parentId: replyToId || null,
    }

    api
      .post(`/blog/detail/comment/${idBlog}`, data, config)
      .then(() => {
        api
          .get(`/blog/detail/${idBlog}`)
          .then((res) => {
            const fullCommentList = res.data.comments || []
            getCmt(fullCommentList)
            setComment('')
          })
          .catch((err) => console.log(err))
      })
      .catch((err) => console.log(err))
  }

  return (
    <div
      className="replay-box"
      style={{
        marginTop: '20px',
        textAlign: 'left', // căn toàn bộ text về bên trái
      }}
    >
      <h2 style={{ fontSize: '20px', marginBottom: '10px' }}>Leave a reply</h2>

      <textarea
        name="message"
        rows="6"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Nhập bình luận..."
        style={{
          width: '100%',
          padding: '10px',
          resize: 'vertical',
          display: 'block',
          marginBottom: '10px',
          textAlign: 'left', // text trong ô nhập cũng căn trái
          border: '1px solid #ccc',
          borderRadius: '5px',
        }}
      />

      {errors && (
        <p style={{ color: 'red', margin: '5px 0', textAlign: 'left' }}>
          {errors}
        </p>
      )}

      <button
        className="btn btn-primary"
        onClick={handleClick}
        style={{
          backgroundColor: '#007bff',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          color: '#fff',
          cursor: 'pointer',
        }}
      >
        Post Comment
      </button>
    </div>
  )
}

export default Cmt
