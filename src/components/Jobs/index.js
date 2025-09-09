import {Component} from 'react'

import Loader from 'react-loader-spinner'

import Cookies from 'js-cookie'

import {BsSearch} from 'react-icons/bs'

import JobCard from '../JobCard'

import Header from '../Header'

import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    jobsData: [],
    profileData: {},
    apiStatus: apiStatusConstants.initial,
    apiJobStatus: apiStatusConstants.initial,
    activeCheckboxList: [],
    searchInput: '',
    activeSalary: '',
  }

  componentDidMount() {
    this.getProfileData()
    this.getJobsData()
  }

  getProfileData = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const profileUrl = 'https://apis.ccbp.in/profile'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(profileUrl, options)
    const data = await response.json()
    if (response.ok === true) {
      const profile = data.profile_details
      console.log(data)
      const fetchedData = {
        name: profile.name,
        profileImageUrl: profile.profile_image_url,
        shortBio: profile.short_bio,
      }
      this.setState({
        profileData: fetchedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onRetryProfile = () => this.getProfileData()

  onRetryJobs = () => this.getJobsData()

  getJobsData = async () => {
    const {activeCheckboxList, activeSalary, searchInput} = this.state
    this.setState({apiJobStatus: apiStatusConstants.inProgress})
    const type = activeCheckboxList.join(',')
    const url = `https://apis.ccbp.in/jobs?employment_type=${type}&minimum_package=${activeSalary}&search=${searchInput}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      console.log(data)
      const fetchedDataResponse = data.jobs.map(eachItem => ({
        id: eachItem.id,
        companyLogoUrl: eachItem.company_logo_url,
        employmentType: eachItem.employment_type,
        jobDescription: eachItem.job_description,
        location: eachItem.location,
        packagePerAnnum: eachItem.package_per_annum,
        rating: eachItem.rating,
        title: eachItem.title,
      }))
      console.log(fetchedDataResponse)
      this.setState({
        jobsData: fetchedDataResponse,
        apiJobStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiJobStatus: apiStatusConstants.failure})
    }
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onEnterSearchInput = event => {
    if (event.key === 'Enter') {
      this.getJobsData()
    }
  }

  onSubmitSearchInput = () => {
    this.getJobsData()
  }

  onSelectSalaryRange = event => {
    this.setState({activeSalary: event.target.id}, this.getJobsData)
  }

  onClickCheckbox = event => {
    const {activeCheckboxList} = this.state
    if (activeCheckboxList.includes(event.target.id)) {
      const updatedList = activeCheckboxList.filter(
        eachBox => eachBox !== event.target.id,
      )
      this.setState({activeCheckboxList: updatedList}, this.getJobsData)
    } else {
      this.setState(
        prevState => ({
          activeCheckboxList: [
            ...prevState.activeCheckboxList,
            event.target.id,
          ],
        }),
        this.getJobsData,
      )
    }
  }

  renderProfileView = () => {
    const {profileData} = this.state
    const {name, profileImageUrl, shortBio} = profileData

    return (
      <div className="profile-container">
        <img src={profileImageUrl} alt="profile" className="profile" />
        <h1 className="profile-heading">{name}</h1>
        <p className="profile-bio">{shortBio}</p>
      </div>
    )
  }

  onSuccessJobsView = () => {
    const {jobsData} = this.state
    const jobsLength = jobsData.length > 0
    return jobsLength ? (
      <>
        <ul className="jobs-lits">
          {jobsData.map(eachJob => (
            <JobCard key={eachJob.id} jobDetails={eachJob} />
          ))}
        </ul>
      </>
    ) : (
      <div className="no-jobs-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
          alt="no jobs"
          className="no-jobs"
        />
        <h1 className="no-job-heading">No Jobs Found</h1>
        <p className="no-job-paragraph">
          We could not find any jobs. Try other filters
        </p>
      </div>
    )
  }

  renderProfileFailureView = () => (
    <div className="error-view-container">
      <h1>Profile Fail</h1>
      <button
        className="failure-button"
        type="button"
        onClick={this.onRetryProfile}
      >
        Retry
      </button>
    </div>
  )

  renderJobsFailureView = () => (
    <>
      <div className="no-jobs-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
          alt="failure view"
          className="no-jobs"
        />
        <h1 className="no-job-heading">Oops! Something Went Wrong</h1>
        <p className="no-job-paragraph">
          We cannot seem to find the page you are looking for
        </p>
        <button
          className="failure-button"
          type="button"
          onClick={this.onRetryJobs}
        >
          Retry
        </button>
      </div>
    </>
  )

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  getCheckBoxesView = () => (
    <ul className="checkBox-list">
      {employmentTypesList.map(eachEmployment => (
        <li className="list-item-type" key={eachEmployment.employmentTypeId}>
          <input
            type="checkbox"
            className="checkbox"
            id={eachEmployment.employmentTypeId}
            onChange={this.onClickCheckbox}
          />
          <label className="label" htmlFor={eachEmployment.employmentTypeId}>
            {eachEmployment.label}
          </label>
        </li>
      ))}
    </ul>
  )

  onRenderSearch = () => {
    const {searchInput} = this.state
    return (
      <>
        <input
          type="search"
          value={searchInput}
          onChange={this.onChangeSearchInput}
          onKeyDown={this.onEnterSearchInput}
          className="search"
          placeholder="Search"
        />
        <button
          className="search-button"
          type="button"
          data-testid="searchButton"
          onClick={this.onSubmitSearchInput}
        >
          (<BsSearch className="search-icon" />)
        </button>
      </>
    )
  }

  getRadioButtonsView = () => (
    <ul className="type-list">
      {salaryRangesList.map(eachType => (
        <li className="list-item-type" key={eachType.salaryRangeId}>
          <input
            type="radio"
            name="option"
            id={eachType.salaryRangeId}
            onChange={this.onSelectSalaryRange}
          />
          <label className="label" htmlFor={eachType.salaryRangeId}>
            {eachType.label}
          </label>
        </li>
      ))}
    </ul>
  )

  renderAllJobsView = () => {
    const {apiJobStatus} = this.state
    switch (apiJobStatus) {
      case apiStatusConstants.success:
        return this.onSuccessJobsView()
      case apiStatusConstants.failure:
        return this.renderJobsFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()

      default:
        return null
    }
  }

  renderAllProfiles = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderProfileView()
      case apiStatusConstants.failure:
        return this.renderProfileFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()

      default:
        return null
    }
  }

  render() {
    return (
      <div className="job-container">
        <Header />
        <div className="inner-container">
          <div className="job-left">
            {this.renderAllProfiles()}
            <hr className="break" />
            <div className="type-container">
              <h1 className="type-heading">Type of Employment</h1>
              {this.getCheckBoxesView()}
            </div>
            <hr className="break" />

            <div className="salary-container">
              <h1 className="salary-heading">Salary Range</h1>
              {this.getRadioButtonsView()}
            </div>
          </div>
          <div className="job-right">
            <div>{this.onRenderSearch()}</div>
            {this.renderAllJobsView()}
          </div>
        </div>
      </div>
    )
  }
}
export default Jobs
