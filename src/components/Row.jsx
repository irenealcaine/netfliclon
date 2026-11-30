import React from 'react'
import DataRow from './DataRow'
import Movie from './Movie'

const Row = ({ title, fetchURL, type = 'movie', id, lazy }) => {
  return (
    <DataRow
      title={title}
      fetchURL={fetchURL}
      id={id}
      lazy={lazy}
      renderItem={(item) => <Movie item={item} type={type} />}
    />
  )
}

export default Row
