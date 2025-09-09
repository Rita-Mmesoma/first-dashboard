import { BsFillBellFill, BsFillEnvelopeFill, BsJustify, BsPersonCircle, BsSearch } from "react-icons/bs"

const Header = () => {
  return (
    <div className="flex bg-green-600 h-[6vh] justify-between items-center text-white z-999">
      <div className="hidden cursor-pointer">
        <BsJustify />
      </div>

      <div className="m-5 cursor-pointer ">
        <BsSearch />
      </div>

      <div className="flex">
        <BsFillBellFill className="cursor-pointer mr-7" />
        <BsFillEnvelopeFill className="cursor-pointer mr-7" />
        <BsPersonCircle className="cursor-pointer mr-5" />
      </div>
    </div>
  )
}

export default Header
