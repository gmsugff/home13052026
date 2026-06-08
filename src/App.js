import React, { Component } from 'react';
import './App.css';
import Header from './components/Header';
import ProfilePhoto from './components/ProfilePhoto';
import PersonalInfo from './components/PersonalInfo';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Footer from './components/Footer';
import { personalData } from './data';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      userData: personalData
    };
  }

  render() {
    const { userData } = this.state;
    
    return (
      <div className="app">
        <Header title="Персональная страница" />
        
        <div className="main-content">
          <div className="left-column">
            <ProfilePhoto 
              photo={userData.photo} 
              name={userData.name} 
            />
            <PersonalInfo 
              name={userData.name}
              phone={userData.phone}
              email={userData.email}
              city={userData.city}
              about={userData.about}
            />
          </div>
          
          <div className="right-column">
            <Experience experience={userData.experience} />
            <Skills skills={userData.skills} />
          </div>
        </div>
        
        <Footer 
          year={new Date().getFullYear()} 
          text="Иванов Иван - Персональная страница" 
        />
      </div>
    );
  }
}

export default App;