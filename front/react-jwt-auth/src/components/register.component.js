import React, { Component } from "react";
import { Link } from "react-router-dom";
import AuthService from "../services/auth-service";

export default class Register extends Component {
  constructor(props) {
    super(props);
    this.handleRegister = this.handleRegister.bind(this);
    this.onChange = this.onChange.bind(this);

    this.state = {
      username: "",
      email: "",
      password: "",
      loading: false,
      successful: false,
      message: ""
    };
  }

  onChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleRegister(e) {
    e.preventDefault();
    const { username, email, password } = this.state;

    if (!username || !email || !password) {
      this.setState({ successful: false, message: "Todos los campos son obligatorios." });
      return;
    }
    if (password.length < 6) {
      this.setState({ successful: false, message: "La contraseña debe tener al menos 6 caracteres." });
      return;
    }

    this.setState({ message: "", loading: true });

    AuthService.register(username, email, password).then(
      () => {
        this.setState({
          loading: false,
          successful: true,
          message: "¡Cuenta creada! Ahora puedes iniciar sesión."
        });
      },
      error => {
        const resMessage =
          (error.response && error.response.data && error.response.data.message) ||
          error.message ||
          error.toString();
        this.setState({ loading: false, successful: false, message: resMessage });
      }
    );
  }

  render() {
    return (
      <div className="col-md-12">
        <div className="card card-container">
          <img
            src="//ssl.gstatic.com/accounts/ui/avatar_2x.png"
            alt="profile-img"
            className="profile-img-card"
          />

          {!this.state.successful && (
            <form onSubmit={this.handleRegister}>
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input type="text" className="form-control" name="username"
                  value={this.state.username} onChange={this.onChange} />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" className="form-control" name="email"
                  value={this.state.email} onChange={this.onChange} />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input type="password" className="form-control" name="password"
                  value={this.state.password} onChange={this.onChange} />
              </div>

              <div className="form-group">
                <button className="btn btn-primary btn-block" disabled={this.state.loading}>
                  {this.state.loading && <span className="spinner-border spinner-border-sm"></span>}
                  <span>Sign Up</span>
                </button>
              </div>
            </form>
          )}

          {this.state.message && (
            <div className="form-group">
              <div className={this.state.successful ? "alert alert-success" : "alert alert-danger"} role="alert">
                {this.state.message}
              </div>
              {this.state.successful && <Link to="/login" className="btn btn-link btn-block">Ir a Login</Link>}
            </div>
          )}
        </div>
      </div>
    );
  }
}
