import { useState } from 'react'
import './App.css'
import Header from '../src/components/Header'
import ApplicantDetails from '../src/components/ApplicantDetails'
import  CentreTypes from '../src/components/CentreTypes'

function App() {

  return (
    <>
      
        <Header />
        <ApplicantDetails />
        <CentreTypes />
      
    </>
  )
}

export default App
