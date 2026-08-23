import React, { Component } from "react";
import "./App.css";

class App extends Component {
  state = {
    Person: {
      fullName: "John Doe",
      bio: "A passionate web developer who enjoys creating modern applications.",
      imgSrc: "https://randomuser.me/api/portraits/men/32.jpg",
      profession: "Full Stack Developer",
    },
    shows: false,
    secondsSinceMount: 0,
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        secondsSinceMount: prevState.secondsSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { Person, shows, secondsSinceMount } = this.state;

    return (
      <div className="App">
        <h1>My Profile</h1>

        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div className="profile">
            <img src={Person.imgSrc} alt={Person.fullName} width="150" />

            <h2>{Person.fullName}</h2>
            <h3>{Person.profession}</h3>
            <p>{Person.bio}</p>
          </div>
        )}

        <p>Component mounted {secondsSinceMount} seconds ago.</p>
      </div>
    );
  }
}

export default App;
