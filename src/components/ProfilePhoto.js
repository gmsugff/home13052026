import React, { Component } from 'react';

class ProfilePhoto extends Component {
  render() {
    return (
      <div className="profile-photo-container">
        <img 
          src={this.props.photo} 
          alt={this.props.name} 
          className="profile-photo"
        />
      </div>
    );
  }
}

export default ProfilePhoto;