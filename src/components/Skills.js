import React, { Component } from 'react';

class Skills extends Component {
  render() {
    return (
      <div className="skills">
        <h2>Навыки</h2>
        <ul className="skills-list">
          {this.props.skills.map((skill, index) => (
            <li key={index} className="skill-item">{skill}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Skills;