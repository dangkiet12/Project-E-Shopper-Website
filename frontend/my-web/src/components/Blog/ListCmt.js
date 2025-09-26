import React from 'react'
import { useNavigate } from 'react-router-dom'
import { imageUrl } from '../../api'

function ListCmt(props) {
  const listComments = props.comments || []
  const navigate = useNavigate()

  const hendleReplay = (id) => {
    const checkLogin = JSON.parse(localStorage.getItem('tokenmember'))
    if (!checkLogin) {
      alert('Vui lòng login')
      navigate('/login')
      return
    }
    if (props.getId) {
      props.getId(id)
    }
  }

  return (
    <div className="response-area" style={{ textAlign: 'left' }}>
      <h2>{listComments.length} RESPONSES</h2>
      <ul className="media-list" style={{ paddingLeft: 0, listStyle: 'none' }}>
        {listComments.map((Cmt, index) => {
          if (Cmt.level === 0) {
            return (
              <React.Fragment key={Cmt.id || index}>
                <li
                  className="media"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: '15px',
                  }}
                >
                  <a className="pull-left" href="#">
                    <img
                      className="media-object"
                      src={`${imageUrl}/${Cmt.user.avatar}`}
                      alt=""
                      style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        marginRight: '10px',
                      }}
                    />
                  </a>
                  <div className="media-body" style={{ flex: 1 }}>
                    <ul
                      className="sinlge-post-meta"
                      style={{
                        paddingLeft: 0,
                        listStyle: 'none',
                        marginBottom: '5px',
                      }}
                    >
                      <li style={{ display: 'inline', marginRight: '10px' }}>
                        <i className="fa fa-user"></i> {Cmt.name_user}
                      </li>
                      <li style={{ display: 'inline', marginRight: '10px' }}>
                        <i className="fa fa-clock-o"></i> 1:33 pm
                      </li>
                      <li style={{ display: 'inline', marginRight: '10px' }}>
                        <i className="fa fa-calendar"></i> DEC 5, 2013
                      </li>
                    </ul>
                    <p style={{ margin: '5px 0' }}>{Cmt.comment}</p>
                    <button
                      className="btn btn-primary"
                      onClick={() => hendleReplay(Cmt.id)}
                    >
                      <i className="fa fa-reply"></i> Replay
                    </button>
                  </div>
                </li>

                {/* Reply con */}
                {listComments.map((reply, j) => {
                  if (reply.id_comment === Cmt.id) {
                    return (
                      <li
                        className="media second-media"
                        key={reply.id || j}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          marginLeft: '60px', // reply thụt nhẹ
                          marginBottom: '15px',
                        }}
                      >
                        <a className="pull-left" href="#">
                          <img
                            className="media-object"
                            src={`${imageUrl}/user/avatar/${reply.image_user}`}
                            alt=""
                            style={{
                              width: '50px',
                              height: '50px',
                              borderRadius: '50%',
                              marginRight: '10px',
                            }}
                          />
                        </a>
                        <div className="media-body" style={{ flex: 1 }}>
                          <ul
                            className="sinlge-post-meta"
                            style={{
                              paddingLeft: 0,
                              listStyle: 'none',
                              marginBottom: '5px',
                            }}
                          >
                            <li style={{ display: 'inline', marginRight: '10px' }}>
                              <i className="fa fa-user"></i> {reply.name_user}
                            </li>
                            <li style={{ display: 'inline', marginRight: '10px' }}>
                              <i className="fa fa-clock-o"></i> 1:33 pm
                            </li>
                            <li style={{ display: 'inline', marginRight: '10px' }}>
                              <i className="fa fa-calendar"></i> DEC 5, 2013
                            </li>
                          </ul>
                          <p style={{ margin: '5px 0' }}>{reply.comment}</p>
                          <button
                            className="btn btn-primary"
                            onClick={() => hendleReplay(reply.id)}
                          >
                            <i className="fa fa-reply"></i> Replay
                          </button>
                        </div>
                      </li>
                    )
                  }
                })}
              </React.Fragment>
            )
          }
        })}
      </ul>
    </div>
  )
}

export default ListCmt
