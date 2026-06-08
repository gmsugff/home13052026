import React, { Component } from 'react';

class Footer extends Component {
  render() {
    return (
      <footer className="footer">
        <p>&copy; {this.props.year} {this.props.text}</p>
      </footer>
    );
  }
}

export default Footer;