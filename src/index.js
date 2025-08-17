import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createRoot } from 'react-dom/client';


class Customer extends React.Component {
  render() {
    return <h2>I am from {this.props.city}!</h2>;
  }
}
class Details extends React.Component {
  // const mycity='melbourne';
  render() {
    return (
      <div>
        <h1>Hello</h1>
      <Customer city='chennai' />
      </div>
   );
  }
}
const root = createRoot(document.getElementById('root'));
root.render(<Details />);