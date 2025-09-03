import React from 'react'
import Bai1 from './components/Bai1'
import UserProfile from './components/UserProfile'
import Welcome from './components/Welcome'
import PageTitle from './components/PageTitle'
import Timer from './components/Timer'
import Modal from './components/Modal'
import Counter from './components/Counter'
import UseForm from './components/UseForm'

export default function App() {
  return (
    <div>
      <Bai1></Bai1>
      <hr />
      <UserProfile></UserProfile>
      <hr />
      <Welcome></Welcome>
      <hr />
      <PageTitle></PageTitle>
      <hr />
      <Timer></Timer>
      <hr />
      <Modal></Modal>
      <hr />
      <Counter></Counter>
      <hr />
      <UseForm></UseForm>
    </div>
  )
}
