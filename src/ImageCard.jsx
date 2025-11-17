import { useState } from "react";
import './ImageCard.css';

function ImageCard({ url, title, description, author, uploadedDateTime, likesHandler, dislikesHandler}) {
    const [localLikes, setLocalLikes] = useState(0);
    const [localDislikes, setLocalDislikes] = useState(0);

    const [comments, setComments] = useState([]);
    const [currentComment, setCurrentComment] = useState("");

    const likeButton = () => {
        setLocalLikes(prevLocalLikes => prevLocalLikes + 1);
        likesHandler();
    };

    const DislikesButton = () => {
        setLocalDislikes(prevLocalDislikes => prevLocalDislikes + 1);
        dislikesHandler();
    };

    const AddComment = () => {
        if (currentComment.trim() !== "") {
            setComments([...comments, currentComment]);
            setCurrentComment("");
        }
    };

    return (
        <div className='image-card' style={{
            width: '100%',
            height: '100%',
            border: '1px solid #bbbabaff',
            boxShadow: '0 2px 5px rgb(0, 0, 0, 0.1)',
            borderRadius: '8px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column',
        }}>
            <div className='image-container' style={{
                width: '92%',
                height: '70%',
                marginTop: '15px',
                overflow: 'hidden',
                borderRadius: '8px',
            }}>
                <img src={url} alt={title} className='image' style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                }}/>
            </div>
            <div className='card-info-container'>
                <h3 className='card-title'>{title}</h3>
                <p className='card-description' style={{
                    color: '#666'
                }}>{description}</p>
                <p className='card-info' style={{color: '#666'}}>
                    <strong style={{color: 'black'}}>Author: </strong>{author}
                </p>
                <p className='card-info' style={{color: '#666'}}>
                    <strong style={{color: 'black'}}>Uploaded: </strong>{uploadedDateTime}
                </p>
            </div>
            <div className="buttons">
                <button 
                className="button"
                onClick={likeButton}
                >
                    <i className="fa-regular fa-thumbs-up"></i>{localLikes}
                </button>
                <button 
                className="button"
                onClick={DislikesButton}
                >
                    <i className="fa-regular fa-thumbs-down"></i>{localDislikes}
                </button>
            </div>
            <div className="Comments">
                <input
                type="text"
                placeholder="Add a comment"
                value={currentComment}
                onChange={(e) => setCurrentComment(e.target.value)}
                />
                <button className='button' onClick={AddComment}><strong>Add</strong></button>
            </div>
            <div className="CommentsHistry">
                <ul className="CommentList">
                    {comments.map((comment) => (
                        <li>{comment}</li>
                   ))}
                </ul>
            </div>
        </div>
    );
}

export default ImageCard;