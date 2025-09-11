// import Barchart from './components/chart/Barchart'
// import Piechart from './components/chart/Piechart'
// import { BsFillArchiveFill } from 'react-icons/bs'
// import Card from './components/card/Card'

import { BsFillArchiveFill, BsFillBellFill, BsFillGrid3X3GapFill, BsPeopleFill } from "react-icons/bs"
import Barchart from "../chart/Barchart"
import Piechart from "../chart/Piechart"
import Card from "../card/Card"

const Dashboard = () => {
  return (
    <div className="w-full">
      <h3 className='p-3 text-green-700 font-bold'>DASHBOARD</h3>
        <div className='grid md:grid-cols-2 p-3 lg:grid-cols-4 gap-2'>
          <Card name='PRODUCTS' num='250' icon={<BsFillArchiveFill />} />
          <Card name='CATEGORIES' num='3000' icon={<BsFillGrid3X3GapFill />} />
          <Card name='CUSTOMERS' num='155' icon={<BsPeopleFill />} />
          <Card name='INVENTORY' num='3500' icon={<BsFillBellFill />} />
        </div>
        <div className='mt-3 flex flex-col md:flex-row justify-evenly'>
          <Barchart />
          <Piechart />
        </div>
        {/* <div className='mt-3 flex justify-evenly'>
          <Barchart />
          <Piechart />
        </div> */}
    </div>
  )
}

export default Dashboard
