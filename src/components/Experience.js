import React, { Component } from 'react';

class ExperienceItem extends Component {
  render() {
    const { period, position, company, description } = this.props.data;
    return (
      <div className="experience-item">
        <div className="exp-period">{period}</div>
        <div className="exp-content">
          <h3>{position}</h3>
          <h4>{company}</h4>
          <p>{description}</p>
        </div>
      </div>
    );
  }
}

class Experience extends Component {
  render() {
    return (
      <div className="experience">
        <h2>Опыт работы</h2>
        {this.props.experience.map(exp => (
          <ExperienceItem key={exp.id} data={exp} />
        ))}
      </div>
    );
  }
}

export default Experience;