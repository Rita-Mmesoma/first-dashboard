
const Card = (props) => {
  return (
    <div className="bg-blue-600 w-full h-[24vh] text-white p-2 flex flex-col justify-between text-2xl rounded-2xl nth-[2]:bg-green-500 nth-[3]:bg-orange-500 nth-[4]:bg-purple-600">
      <div className="flex justify-between items-center ">
        <p className="font-bold">{props.name}</p>
        <p className="">{props.icon}</p>
      </div>
      <p className="ml-3 text-3xl">{props.num}</p>
    </div>
  )
}

export default Card
