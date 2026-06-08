import React, { Component } from 'react';

class PersonalInfo extends Component {
  render() {
    const { name, phone, email, city, about } = this.props;
    return (
      <div className="personal-info">
        <h2>Личная информация</h2>
        <div className="info-item">
          <strong>ФИО:</strong> <span>{name}</span>
        </div>
        <div className="info-item">
          <strong>Телефон:</strong> <span>{phone}</span>
        </div>
        <div className="info-item">
          <strong>Email:</strong> <span>{email}</span>
        </div>
        <div className="info-item">
          <strong>Город:</strong> <span>{city}</span>
        </div>
        <div className="about-item">
          <strong>О себе:</strong>
          <p>{about}</p>
        </div>
      </div>
    );
  }
}

export default PersonalInfo;