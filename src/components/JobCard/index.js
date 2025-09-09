import {Link} from 'react-router-dom'

import {AiFillStar} from 'react-icons/ai'

import {MdLocationOn} from 'react-icons/md'

import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

const JobCard = props => {
  const {jobDetails} = props
  const {
    companyLogoUrl,
    title,
    id,
    rating,
    location,
    packagePerAnnum,
    jobDescription,
    employmentType,
  } = jobDetails
  return (
    <Link to={`/jobs/${id}`}>
      <li className="job-list-item">
        <div className="first">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div className="first-inner">
            <h1 className="title">{title}</h1>
            <div className="star-container">
              <AiFillStar className="star" />
              <p className="rating">{rating}</p>
            </div>
          </div>
        </div>
        <div className="second">
          <div className="second-inner">
            <div className="item-container">
              <MdLocationOn className="icon" />
              <p className="location">{location}</p>
            </div>

            <div className="item-container">
              <BsBriefcaseFill className="icon" />
              <p className="location">{employmentType}</p>
            </div>
          </div>
          <p className="package">{packagePerAnnum}</p>
        </div>
        <h1 className="description">Description</h1>
        <p className="description1">{jobDescription}</p>
      </li>
    </Link>
  )
}
export default JobCard
