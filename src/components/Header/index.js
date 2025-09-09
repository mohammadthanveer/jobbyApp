import {Link, withRouter} from 'react-router-dom'

import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }
  return (
    <ul className="header-container">
      <Link to="/">
        <li>
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="logo"
          />
        </li>
      </Link>

      <li className="header-list">
        <Link to="/">
          <h1 className="list-item">Home</h1>
        </Link>
        <Link to="/jobs">
          <h1 className="list-item">Jobs</h1>
        </Link>
      </li>
      <li>
        <button className="logout-button" type="button" onClick={onClickLogout}>
          Logout
        </button>
      </li>
    </ul>
  )
}
export default withRouter(Header)
