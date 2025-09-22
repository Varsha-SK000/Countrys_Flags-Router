// import React, { useEffect, useState } from 'react'
// import Loading from '../components/Loading'
// import { Link } from 'react-router-dom'

// const CountryList = () => {
//   const [CountryDatas, setCountryData] = useState([])
//   const [isLoading, setLoading] = useState(true)

//   useEffect(() => {
//     fetch("https://restcountries.com/v3.1/all")
//       .then((res) => res.json())
//       .then((data) => {
//         setCountryData(data) 
//       })
//       .finally(() => {
//         setLoading(false)
//       })
//   }, [])

//   if (isLoading) {
//     return <Loading />
//   }

//   return (
//     <div>
//       <h1 className='text-3xl font-bold mb-4'>Countries</h1>
//       <div className='card-container grid grid-cols-4 gap-4'>
//         {CountryDatas.map((country) => {
//           return (
//             <Link
//               key={country.cca3} 
//               to={`/country/${country.name.common}`} 
//               className="p-4 border rounded-xl shadow-md"
//             >
//               <img
//                 className='w-full h-32 object-contain'
//                 src={country.flags.svg} 
//                 alt={country.name.common}
//               />
//               <h2>{country.name.common}</h2>
//             </Link>
//           )
//         })}
//       </div>
//     </div>
//   )
// }

// export default CountryList

import React, { useEffect, useState } from 'react'
import Loading from '../components/Loading'
import { Link } from 'react-router-dom'

const CountryList = () => {
  const [CountryDatas, setCountryDatas] = useState([])
  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,cca3,flags")
      .then((res) => res.json())
      .then((data) => {
        setCountryDatas(data)
      })
      .catch((err) => console.error("Error fetching countries:", err))
      .finally(() => {
        setLoading(false)
      })
  }, [])

  if (isLoading) {
    return <Loading />
  }

  return (
    <div>
      <h1 className='text-3xl font-bold mb-4'>Countries</h1>
      <div className='card-container grid grid-cols-4 gap-4'>
        {CountryDatas.map((country) => {
          return (
            <Link
              key={country.cca3}
              to={`/country/${country.name.common}`}
              className="p-4 border rounded-xl shadow-md hover:shadow-lg transition"
            >
              <img
                className='w-full h-32 object-contain'
                src={country.flags.svg}
                alt={country.name.common}
              />
              <h2 className='mt-2 font-semibold text-lg'>{country.name.common}</h2>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default CountryList
