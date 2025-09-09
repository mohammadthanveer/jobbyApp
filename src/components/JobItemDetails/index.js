import {Component} from 'react'

import Loader from 'react-loader-spinner'

import Cookies from 'js-cookie'

import {MdLocationOn} from 'react-icons/md'

import {AiFillStar} from 'react-icons/ai'

import {BiLinkExternal} from 'react-icons/bi'

import {BsBriefcaseFill} from 'react-icons/bs'

import Header from '../Header'

import SimilarData from '../SimilarData'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    jobItemDetailsList: [],
    similarJobList: [],
  }

  componentDidMount() {
    this.getJobItemDetails()
  }

  getJobItemDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      const updatedData = [data.job_details].map(eachItem => ({
        companyLogoUrl: eachItem.company_logo_url,
        companyWebsiteUrl: eachItem.company_website_url,
        employmentType: eachItem.employment_type,
        id: eachItem.id,
        jobDescription: eachItem.job_description,
        skills: eachItem.skills.map(eachSkill => ({
          imageUrl: eachSkill.image_url,
          name: eachSkill.name,
        })),
        lifeAtCompany: {
          description: eachItem.life_at_company.description,
          imageUrl: eachItem.life_at_company.image_url,
        },
        location: eachItem.location,
        packagePerAnnum: eachItem.package_per_annum,
        rating: eachItem.rating,
        title: eachItem.title,
      }))
      const similarUpdatedData = data.similar_jobs.map(eachSimilar => ({
        companyLogoUrl: eachSimilar.company_logo_url,
        location: eachSimilar.location,
        employmentType: eachSimilar.employment_type,
        id: eachSimilar.id,
        jobDescription: eachSimilar.job_description,
        rating: eachSimilar.rating,
        title: eachSimilar.title,
      }))
      this.setState({
        jobItemDetailsList: updatedData,
        similarJobList: similarUpdatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onRenderSuccess = () => {
    const {jobItemDetailsList, similarJobList} = this.state
    if (jobItemDetailsList.length > 0) {
      const {
        companyLogoUrl,
        companyWebsiteUrl,
        employmentType,
        jobDescription,

        skills,
        lifeAtCompany,
        location,
        packagePerAnnum,
        rating,
        title,
      } = jobItemDetailsList[0]
      return (
        <>
          <div className="job-item-container">
            <div className="first">
              <img
                src={companyLogoUrl}
                alt="job details company logo"
                className="company-logo"
              />
              <div className="first-inner">
                <h1 className="job-item-heading">{title}</h1>
                <div className="star-container">
                  <AiFillStar className="star" />
                  <p className="rating">{rating}</p>
                </div>
              </div>
            </div>
            <div className="second">
              <div className="second-inner">
                <div className="one">
                  <MdLocationOn className="location-logo" />
                  <p className="location">{location}</p>
                </div>
                <div className="one">
                  <BsBriefcaseFill className="location-logo" />
                  <p className="location">{employmentType}</p>
                </div>
              </div>
              <p className="salary">{packagePerAnnum}</p>
            </div>
            <hr className="break-line" />
            <div className="description-container">
              <h1 className="salary">Description</h1>
              <a href={companyWebsiteUrl} className="link">
                Visit <BiLinkExternal />
              </a>
            </div>

            <p className="location">{jobDescription}</p>
            <h1 className="salary">Skills</h1>
            <ul className="skill-list">
              {skills.map(eachSkill => (
                <li className="skill-item" key={eachSkill.name}>
                  <img
                    src={eachSkill.imageUrl}
                    alt={eachSkill.name}
                    className="skill-image"
                  />
                  <p className="skill-name">{eachSkill.name}</p>
                </li>
              ))}
            </ul>
            <div className="life-container">
              <div className="life-first">
                <h1 className="skills">Life at Company</h1>
                <p className="salary">{lifeAtCompany.description}</p>
              </div>
              <img
                src={lifeAtCompany.imageUrl}
                alt="life at company"
                className="life-image"
              />
            </div>
          </div>
          <h1 className="skills">Similar Jobs</h1>
          <ul className="similar-list">
            {similarJobList.map(eachItem => (
              <SimilarData
                key={eachItem.id}
                similarDetails={eachItem}
                employmentType={employmentType}
              />
            ))}
          </ul>
        </>
      )
    }
    return null
  }

  onRetryJobsList = () => {
    this.getJobItemDetails()
  }

  renderFailureView = () => (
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
          onClick={this.onRetryJobsList}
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

  renderAllViews = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.onRenderSuccess()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="container">
        <Header />
        <>{this.renderAllViews()}</>
      </div>
    )
  }
}
export default JobItemDetails
