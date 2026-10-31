import { useState } from 'react'
import { MenuItem, Select, SelectChangeEvent } from '@mui/material'

export default function TimeSelect() {
  const [time, setTime] = useState('All time')

  const handleChange = (event: SelectChangeEvent) => {
    setTime(event.target.value)
  }

  return (
    <Select value={time} onChange={handleChange}>
      <MenuItem value='All time'>All time</MenuItem>
      <MenuItem value='Last Week'>Last Week</MenuItem>
      <MenuItem value='Last Month'>Last Month</MenuItem>
      <MenuItem value='Last Year'>Last Year</MenuItem>
    </Select>
  )
}
