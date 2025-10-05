import React from 'react'
import Nav from '../../components/navigation/Nav.jsx'
import LeftSide from './LeftSide.jsx'
import RightSide from './RightSide.jsx'
import MiddleBoard from './MiddleBoard.jsx'
import classes from './Dashboard.module.css'
const DashBoard = () => {
  return (
    <div className={classes.main_container}>
     <Nav />
     <div className={classes.board_container}>
        <LeftSide />
        <MiddleBoard />
        <RightSide />
     </div>
    </div>
  )
}

export default DashBoard
