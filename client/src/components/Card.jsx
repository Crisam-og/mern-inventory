const Card = ({ icon, title, value }) => {
  return (
    <div className="gb-white text-dark p-4 rounded-lg shadow-md flex items-center space-x-6
     dark:bg-gray-800 dark:text-white">
        <div className="text-3x1 text-gray-500"> { icon } </div>
        <div>
            <h2 className="text-lg font-semibold"> { title } </h2>
            <p className="text-x1"> { value } </p>
        </div>
    </div>
  )
}

export default Card