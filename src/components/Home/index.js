import {Link} from 'react-router-dom'

import Header from '../Header'
import './index.css'

const Home = props => {
  const clickOnJobs = () => {
    const {history} = props
    history.replace('/jobs')
  }
  return (
    <div className="home-container">
      <Header />
      <h1 className="home-heading">
        Find The Job That
        <br /> Fits Your Life
      </h1>
      <p className="home-paragraph">
        Millions of people are searching for jobs salary
        <br /> information, company reviews. Find the job that fits your
        <br /> abilities and potential.
      </p>
      <Link to="/jobs">
        <button className="jobs-button" type="button" onClick={clickOnJobs}>
          Find Jobs
        </button>
      </Link>
    </div>
  )
}
export default Home
