import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import styled from 'styled-components'

import './index.css'

const LoginButton = styled.button`
  color: #ffffff;
  background-color: #3b82f6;
  border: none;
  border-radius: 6px;
  padding: 10px 16px;
  font-weight: 600;
  cursor: pointer;
`

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    errorMsg: '',
    isLoading: false,
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onToggleShowPassword = event => {
    this.setState({showPassword: event.target.checked})
  }

  onSubmitForm = async event => {
    event.preventDefault()

    const {username, password} = this.state
    const {history} = this.props

    this.setState({
      isLoading: true,
      errorMsg: '',
    })

    const userDetails = {username, password}

    // Important: Do not add Content-Type here.
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch('https://apis.ccbp.in/login', options)

      const data = await response.json()

      if (response.ok) {
        Cookies.set('jwt_token', data.jwt_token, {
          expires: 30,
          path: '/',
        })

        history.replace('/')
      } else {
        this.setState({
          errorMsg: data.error_msg,
          isLoading: false,
        })
      }
    } catch (error) {
      this.setState({
        errorMsg: 'Something went wrong. Please try again.',
        isLoading: false,
      })
    }
  }

  render() {
    const {username, password, showPassword, errorMsg, isLoading} = this.state

    if (Cookies.get('jwt_token') !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="login-page">
        <form className="login-form" onSubmit={this.onSubmitForm}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="website logo"
            className="login-logo"
          />

          <label htmlFor="username">USERNAME</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={this.onChangeUsername}
            placeholder="Username"
          />

          <label htmlFor="password">PASSWORD</label>
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={this.onChangePassword}
            placeholder="Password"
          />

          <div className="show-password">
            <input
              id="showPassword"
              type="checkbox"
              checked={showPassword}
              onChange={this.onToggleShowPassword}
            />
            <label htmlFor="showPassword">Show Password</label>
          </div>

          <LoginButton
            type="submit"
            className="login-button"
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </LoginButton>

          {errorMsg !== '' && <p className="error-message">*{errorMsg}</p>}
        </form>
      </div>
    )
  }
}

export default LoginForm
