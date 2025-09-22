// import React, { useEffect, useState } from 'react'
// import { useParams } from 'react-router-dom'
// import Loading from '../components/Loading'

// const CountryDetails = () => {
//   const { name } = useParams()
//   const [CountryData, setCountryData] = useState(null)
//   const [isLoading, setLoading] = useState(true)

//   useEffect(() => {
//     fetch("https://restcountries.com/v3.1/all?fields=name,cca3,flags")
//       .then((res) => res.json())
//       .then((data) => {
//         setCountryData(data)
//       })
//       .finally(() => {
//         setLoading(false)
//       })
//   }, [name])

//   if (isLoading) {
//     return <Loading />
//   }

//   if (!CountryData) {
//     return <p>Country not found</p>
//   }

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold">{CountryData?.name?.common}</h2>
//       <img className="my-4 w-64" src={CountryData?.flags?.svg} alt={CountryData?.name?.common} />
//       <p><b>Capital:</b> {CountryData?.capital?.[0]}</p>
//       <p><b>Region:</b> {CountryData?.region}</p>
//       <p><b>Population:</b> {CountryData?.population.toLocaleString()}</p>
//     </div>
//   )
// }

// export default CountryDetails

import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from '../components/Loading'

const CountryDetails = () => {
  const { name } = useParams()
  const [CountryData, setCountryData] = useState(null)
  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    fetch(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(
        name
      )}?fullText=true&fields=name,flags,capital,region,population`
    )
      .then((res) => res.json())
      .then((data) => {
        setCountryData(data[0])
      })
      .catch((err) => console.error("Error fetching country:", err))
      .finally(() => {
        setLoading(false)
      })
  }, [name])

  if (isLoading) {
    return <Loading />
  }

  if (!CountryData) {
    return <p>Country not found</p>
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">{CountryData?.name?.common}</h2>
      <img
        className="my-4 w-64"
        src={CountryData?.flags?.svg}
        alt={CountryData?.name?.common}
      />
      <p>
        <b>Capital:</b> {CountryData?.capital?.[0] || "N/A"}
      </p>
      <p>
        <b>Region:</b> {CountryData?.region}
      </p>
      <p>
        <b>Population:</b> {CountryData?.population.toLocaleString()}
      </p>
    </div>
  )
}

export default CountryDetails
