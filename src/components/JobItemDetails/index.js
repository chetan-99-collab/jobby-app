import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {BsStarFill, BsFillBriefcaseFill} from 'react-icons/bs'
import {MdLocationOn, MdOpenInNew} from 'react-icons/md'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {jobData: {}, similarJobs: [], skills: [], lifeAtCompany: {}, apiStatus: apiStatusConstants.initial}

  componentDidMount() {
    this.getJobItemDetails()
  }

  getJobItemDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {params} = match
    const {id} = params
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const fetchedData = await response.json()
      const jobDetails = fetchedData.job_details

      const updatedJobDetails = {
        companyLogoUrl: jobDetails.company_logo_url,
        companyWebsiteUrl: jobDetails.company_website_url,
        employmentType: jobDetails.employment_type,
        id: jobDetails.id,
        jobDescription: jobDetails.job_description,
        location: jobDetails.location,
        packagePerAnnum: jobDetails.package_per_annum,
        rating: jobDetails.rating,
        title: jobDetails.title,
      }

      const updatedSkills = jobDetails.skills.map(eachSkill => ({
        name: eachSkill.name,
        imageUrl: eachSkill.image_url,
      }))

      const updatedLifeAtCompany = {
        description: jobDetails.life_at_company.description,
        imageUrl: jobDetails.life_at_company.image_url,
      }

      const updatedSimilarJobs = fetchedData.similar_jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        rating: eachJob.rating,
        title: eachJob.title,
      }))

      this.setState({
        jobData: updatedJobDetails,
        skills: updatedSkills,
        lifeAtCompany: updatedLifeAtCompany,
        similarJobs: updatedSimilarJobs,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-img"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-description">
        We cannot seem to find the page you are looking for
      </p>
      <button type="button" className="retry-button" onClick={this.getJobItemDetails}>
        Retry
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {jobData, skills, lifeAtCompany, similarJobs} = this.state
    const {
      companyLogoUrl,
      title,
      rating,
      location,
      employmentType,
      packagePerAnnum,
      jobDescription,
      companyWebsiteUrl,
    } = jobData

    return (
      <div className="job-item-details-success-view">
        <div className="job-item-container">
          <div className="job-item-top-section">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="company-logo"
            />
            <div>
              <h1 className="job-title">{title}</h1>
              <div className="rating-container">
                <BsStarFill className="star-icon" />
                <p>{rating}</p>
              </div>
            </div>
          </div>

          <div className="job-item-middle-section">
            <div className="location-employment-container">
              <MdLocationOn />
              <p>{location}</p>
              <BsFillBriefcaseFill />
              <p>{employmentType}</p>
            </div>
            <p className="package">{packagePerAnnum}</p>
          </div>

          <hr className="separator" />

          <div className="description-container">
            <div className="description-header">
              <h1>Description</h1>
              <a href={companyWebsiteUrl} target="_blank" rel="noreferrer">
                Visit <MdOpenInNew />
              </a>
            </div>
            <p>{jobDescription}</p>
          </div>

          <div className="skills-section">
            <h1>Skills</h1>
            <ul className="skills-list">
              {skills.map(eachSkill => (
                <li key={eachSkill.name} className="skill-item">
                  <img src={eachSkill.imageUrl} alt={eachSkill.name} className="skill-image" />
                  <p>{eachSkill.name}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="life-at-company-section">
            <h1>Life at Company</h1>
            <div className="life-at-company-container">
              <p>{lifeAtCompany.description}</p>
              <img src={lifeAtCompany.imageUrl} alt="life at company" className="life-img" />
            </div>
          </div>
        </div>

        <div className="similar-jobs-section">
          <h1>Similar Jobs</h1>
          <ul className="similar-jobs-list">
            {similarJobs.map(eachJob => (
              <li key={eachJob.id} className="similar-job-item">
                <img
                  src={eachJob.companyLogoUrl}
                  alt="similar job company logo"
                  className="company-logo"
                />
                <h1>{eachJob.title}</h1>
                <div className="rating-container">
                  <BsStarFill className="star-icon" />
                  <p>{eachJob.rating}</p>
                </div>
                <h1>Description</h1>
                <p>{eachJob.jobDescription}</p>
                <div className="location-employment-container">
                  <MdLocationOn />
                  <p>{eachJob.location}</p>
                  <BsFillBriefcaseFill />
                  <p>{eachJob.employmentType}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  renderJobItemDetails = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoaderView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <div className="job-item-details-container">
          {this.renderJobItemDetails()}
        </div>
      </>
    )
  }
}

export default JobItemDetails
