import {Link} from 'react-router-dom'
import {FaStar, FaBriefcase, FaMapMarkerAlt} from 'react-icons/fa'
import './index.css'

const JobCard = props => {
  const {jobDetails} = props
  const {
    id,
    title,
    rating,
    location,
    jobDescription,
    employmentType,
    packagePerAnnum,
    companyLogoUrl,
  } = jobDetails

  return (
    <Link to={`/jobs/${id}`} className="job-link">
      <li className="job-card">
        <div className="job-header">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div className="title-rating">
            <h1 className="job-title">{title}</h1>
            <div className="rating-container">
              <FaStar className="star-icon" />
              <p>{rating}</p>
            </div>
          </div>
        </div>

        <div className="job-details">
          <div className="location-employment">
            <div className="detail-item">
              <FaMapMarkerAlt className="icon" />
              <p>{location}</p>
            </div>
            <div className="detail-item">
              <FaBriefcase className="icon" />
              <p>{employmentType}</p>
            </div>
          </div>
          <p className="package">{packagePerAnnum}</p>
        </div>

        <hr className="separator" />

        <h1 className="description-heading">Description</h1>
        <p className="description">{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobCard
