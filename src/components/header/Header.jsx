import { BsFillBellFill, BsFillEnvelopeFill, BsJustify, BsPersonCircle, BsSearch } from "react-icons/bs"

const Header = ({showSidebar}) => {

  return (
    <div className="flex bg-green-600 h-[8vh] justify-between items-center text-white z-999 top-0">
      <div className="md:hidden block cursor-pointer m-5">
        <BsJustify onClick={showSidebar} />
      </div>

      <div className="m-5 cursor-pointer hidden md:block ">
        <BsSearch />
      </div>

      <div className="flex">
        <BsSearch className="md:hidden cursor-pointer mr-7" />
        <BsFillBellFill className="cursor-pointer mr-7" />
        <BsFillEnvelopeFill className="cursor-pointer mr-7" />
        <BsPersonCircle className="cursor-pointer mr-5" />
      </div>
    </div>
  )
}

export default Header
