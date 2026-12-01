import React, { Component } from "react";
import UserService from "../services/user-service";

export default class Home extends Component {
  constructor(props) {
    super(props);

    this.state = {
      content: []
    };
  }

  componentDidMount() {
    UserService.getPublicContent().then(
      response => {
        this.setState({
          content: Array.isArray(response.data) ? response.data : []
        });
      },
      error => {
        // Si el backend no responde con una lista, mostrar la página vacía en vez de romperla
        this.setState({
          content: []
        });
      }
    );
  }


  render() {
    return (
      <div className="container">
        {this.state.content.length === 0 && (
          <header className="jumbotron">
            <h3>Bienvenido a CrudApp</h3>
            <p>Aún no hay publicaciones. Usa Sign Up / Login en la barra superior.</p>
          </header>
        )}
        {this.state.content.map((item) => (
        <header className="jumbotron">
          <div className="row justify-content-between">
            <h3>{item.title}</h3>
            <h3 className="float-right">Created By: {item.createdBy}</h3>


          </div>
           <hr />


          <h3>Content of Post</h3>
          <br />
          <h4>{item.content}</h4>
          <br />
          <b className="float-right">{item.createdAt ? item.createdAt.split("T")[0] : ""}</b>

        </header>
        ))}
      </div>
    );
  }
}