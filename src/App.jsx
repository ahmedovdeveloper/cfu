import React from 'react'
import Header from './components/Header'
import Banner from './components/Banner'
import News from './components/News'
import Advertisement from './components/Advertisement'
import Matches from './components/Matches'



import advertisement1 from "./assets/img/banner1.jpg"
import advertisement2 from "./assets/img/banner2.jpg"
import PlayersSwiper from './components/PlayersSwiper'
const App = () => {
  return (
    <>
      <Header />
      <Banner />
      <News />
      <Advertisement url={advertisement1} />
      <Matches/>
      <Advertisement url={advertisement2}/>
      <PlayersSwiper/>
    </>
  )
}

export default App