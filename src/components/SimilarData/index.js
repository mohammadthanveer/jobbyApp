import {AiFillStar} from 'react-icons/ai'

import {MdLocationOn} from 'react-icons/md'

import {BsBriefcaseFill} from 'react-icons/bs'
import './index.css'

const SimilarData = props => {
  const {similarDetails} = props
  const {
    companyLogoUrl,

    employmentType,
    jobDescription,

    title,
    location,
    rating,
  } = similarDetails
  return (
    <li className="similar-list-item">
      <div className="first">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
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
      <h1 className="description">Description</h1>
      <p className="description1">{jobDescription}</p>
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
      </div>
    </li>
  )
}
export default SimilarData
