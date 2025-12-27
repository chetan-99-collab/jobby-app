import {Component} from 'react'
import {BsSearch} from 'react-icons/bs'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import Header from '../Header'
import Profile from '../Profile'
import JobCard from '../JobCard'
import './index.css'

class Jobs extends Component {
  state = {
    jobsList: [],
    searchInput: '',
    employmentTypes: [],
    minimumPackage: '',
    isLoading: true,
    isError: false,
  }

  componentDidMount() {
    this.getJobsData()
  }

  getJobsData = async () => {
    this.setState({isLoading: true})
    const jwtToken = Cookies.get('jwt_token')
    const {employmentTypes, minimumPackage, searchInput} = this.state
    const employmentString = employmentTypes.join(',')
    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentString}&minimum_package=${minimumPackage}&search=${searchInput}`

    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }

    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedJobs = data.jobs.map(each => {
        const {
          id,
          title,
          rating,
          location,
          job_description: jobDescription,
          employment_type: employmentType,
          package_per_annum: packagePerAnnum,
          company_logo_url: companyLogoUrl,
        } = each
        return {
          id,
          title,
          rating,
          location,
          jobDescription,
          employmentType,
          packagePerAnnum,
          companyLogoUrl,
        }
      })
      this.setState({jobsList: updatedJobs, isLoading: false, isError: false})
    } else {
      this.setState({isLoading: false, isError: true})
    }
  }

  onSearchChange = event => this.setState({searchInput: event.target.value})

  onSearchClick = () => {
    this.getJobsData()
  }

  onChangeEmployment = event => {
    const {employmentTypes} = this.state
    const {value} = event.target
    if (employmentTypes.includes(value)) {
      this.setState(
        {employmentTypes: employmentTypes.filter(each => each !== value)},
        this.getJobsData,
      )
    } else {
      this.setState(
        {employmentTypes: [...employmentTypes, value]},
        this.getJobsData,
      )
    }
  }

  onChangeSalary = event =>
    this.setState({minimumPackage: event.target.value}, this.getJobsData)

  renderJobs = () => {
    const {jobsList} = this.state
    if (jobsList.length === 0) {
      return (
        <div className="no-jobs">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters.</p>
        </div>
      )
    }
    return (
      <ul className="jobs-list">
        {jobsList.map(each => (
          <JobCard key={each.id} jobDetails={each} />
        ))}
      </ul>
    )
  }

  renderFailure = () => (
    <div className="jobs-error">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" onClick={this.getJobsData}>
        Retry
      </button>
    </div>
  )

  renderJobsView = () => {
    const {isLoading, isError} = this.state
    if (isLoading) {
      return (
        <div className="loader-container" data-testid="loader">
          <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
        </div>
      )
    }
    if (isError) {
      return this.renderFailure()
    }
    return this.renderJobs()
  }

  render() {
    const {searchInput} = this.state

    return (
      <>
        <Header />
        <div className="jobs-container">
          <div className="filters-container">
            <Profile />
            <hr className="separator" />

            {/* Employment Types */}
            <h1 className="filter-heading">Type of Employment</h1>
            <ul>
              <li>
                <input
                  type="checkbox"
                  value="FULLTIME"
                  id="FULLTIME"
                  onChange={this.onChangeEmployment}
                />
                <label htmlFor="FULLTIME">Full Time</label>
              </li>
              <li>
                <input
                  type="checkbox"
                  value="PARTTIME"
                  id="PARTTIME"
                  onChange={this.onChangeEmployment}
                />
                <label htmlFor="PARTTIME">Part Time</label>
              </li>
              <li>
                <input
                  type="checkbox"
                  value="FREELANCE"
                  id="FREELANCE"
                  onChange={this.onChangeEmployment}
                />
                <label htmlFor="FREELANCE">Freelance</label>
              </li>
              <li>
                <input
                  type="checkbox"
                  value="INTERNSHIP"
                  id="INTERNSHIP"
                  onChange={this.onChangeEmployment}
                />
                <label htmlFor="INTERNSHIP">Internship</label>
              </li>
            </ul>

            <hr className="separator" />

            {/* Salary Ranges */}
            <h1 className="filter-heading">Salary Range</h1>
            <ul>
              <li>
                <input
                  type="radio"
                  name="salary"
                  value="1000000"
                  id="1000000"
                  onChange={this.onChangeSalary}
                />
                <label htmlFor="1000000">10 LPA and above</label>
              </li>
              <li>
                <input
                  type="radio"
                  name="salary"
                  value="2000000"
                  id="2000000"
                  onChange={this.onChangeSalary}
                />
                <label htmlFor="2000000">20 LPA and above</label>
              </li>
              <li>
                <input
                  type="radio"
                  name="salary"
                  value="3000000"
                  id="3000000"
                  onChange={this.onChangeSalary}
                />
                <label htmlFor="3000000">30 LPA and above</label>
              </li>
              <li>
                <input
                  type="radio"
                  name="salary"
                  value="4000000"
                  id="4000000"
                  onChange={this.onChangeSalary}
                />
                <label htmlFor="4000000">40 LPA and above</label>
              </li>
            </ul>
          </div>

          <div className="jobs-content">
            <div className="search-bar">
              <input
                type="search"
                value={searchInput}
                onChange={this.onSearchChange}
                placeholder="Search"
              />
              <button
                type="button"
                data-testid="searchButton"
                onClick={this.onSearchClick}
              >
                <BsSearch />
              </button>
            </div>

            {this.renderJobsView()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
