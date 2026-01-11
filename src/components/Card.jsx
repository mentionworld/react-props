import './Card.css';

const Card = (props) => {
    return (
        <div className='card-container'>
            <div className="card">
                <div className="card-top-container">
                    <div className="company-logo">
                        <img src={props.companyLogo} alt={props.companyName} height={44} width={44} loading='lazy' />
                    </div>
                    <div className="bookmark">
                        <span>Save</span>
                    </div>
                </div>
                <div className="card-middle-container">
                    <div className="company-title">
                        <h1 className="title">
                            {props.companyName}
                        </h1>
                        <span className='post-date'>{props.postDate}</span>
                    </div>
                    <div className="job-role">
                        <h2 className="role">
                            {props.role}
                        </h2>
                    </div>
                    <div className="job-type">
                        <span className="type">{props.jobType}</span>
                    </div>
                </div>
                <div className="card-bottom-container">
                    <div className="pay-location">
                        <div className="pay">
                            {props.pay}
                        </div>
                        <div className="location">
                            {props.location}
                        </div>
                    </div>
                    <div className="apply-btn">
                        <button>Apply Now</button>
                    </div> 
                </div>
            </div>
        </div>
    )
}

export default Card
