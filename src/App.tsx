import React, { Component } from 'react'
import Bai1 from './components/Bai1'
import UserProfile from './components/UserProfile'
import Welcome from './components/Welcome'
import PageTitle from './components/PageTitle'
import Timer from './components/Timer'
import Bai6 from './components/Bai6'
import Counter from './components/Counter'
export default class App extends Component {
  render() {
    const boxStyle: React.CSSProperties = {
      border: '2px solid red',
      padding: '16px',
      marginBottom: '16px'
    }

    return (
      <div>
        <div style={boxStyle}><Bai1 /></div>
        <div style={boxStyle}><UserProfile /></div>
        <div style={boxStyle}><Welcome /></div>
        <div style={boxStyle}><PageTitle /></div>
        <div style={boxStyle}><Timer /></div>
        <div style={boxStyle}><Bai6 /></div>
        <div style={boxStyle}><Counter /></div>
      </div>
    )
  }
}
