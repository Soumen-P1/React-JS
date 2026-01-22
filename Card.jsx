
import profilePic from './assets/img.jpg'
function Card(){

    return(
        <div className="card">
            <img className= "card-image" src={profilePic} alt="profile picture" />
            <h2 className="card-title">Bro Code</h2>
            <p className="card-text">I am a Coder and watch movies</p>
        </div>
    );
}

export default Card