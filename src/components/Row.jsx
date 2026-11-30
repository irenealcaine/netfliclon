import React from 'react'
import DataRow from './DataRow'
import Movie from './Movie'

const Row = ({ title, fetchURL, type = 'movie' }) => {
  return (
    <DataRow
      title={title}
      fetchURL={fetchURL}
      renderItem={(item) => <Movie item={item} type={type} />}
    />
  )
}

export default Row
