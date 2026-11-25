import { roomsDummyData } from '@/assets/assets'
import Title from '@/components/Title'
import { useAppContext } from '@/context/AppContext'
import React, { useEffect, useState } from 'react' // eslint-disable-line no-unused-vars
import toast from 'react-hot-toast'

const ListRoom = () => {
  const [rooms, setRooms] = useState([])
  const {axios, getToken, user,currency} = useAppContext()
  //fetch rooms of the hotel owner
  const fetchRooms = async () => {
    try {
      const {data} = await axios.get('/api/rooms/owner', {
        headers: {
          Authorization: `Bearer ${await getToken()}`
        }
      })
      if (data.success) {
        setRooms(data.rooms)
      } else{
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
    }
  }
  //toggle room availability
  const toggleAvailability = async (roomId) => {
    try {
      const {data} = await axios.post('/api/rooms/toggle-availability', {
        roomId
      }, {
        headers: {
          Authorization: `Bearer ${await getToken()}`
        }
      })
      if (data.success) {
        toast.success("Room availability updated")
        fetchRooms()
      } else{
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    if (user) {
      fetchRooms()
    }
  }, [user])
  return (
    <div>
      <Title align='left' font='outfit' title='List Room' subTitle='View, edit, and manage your hotel rooms. Add, update, or remove rooms to keep your inventory accurate.' />
      <p className='text-gray-500 mt-8'>All Rooms</p>
      <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll mt-3'>
       <table>
        <thead className='bg-gray-50'>
       <tr>
    <th className='py-3 px-4 text-gray-800 font-medium'>Room Type</th>
    <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Facility</th>
    <th className='py-3 px-4 text-gray-800 font-medium text-center'>Price per Night</th>
    <th className='py-3 px-4 text-gray-800 font-medium text-center'>Action</th>
  </tr>
</thead>
<tbody className='text-sm'>
 {
  rooms.map((item, index) => (
    <tr key={index}>
      <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{item.roomType}</td>
      <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>{item.amenities.join(', ')}</td>
      <td className='py-3 px-4 text-center'>{currency} {item.pricePerNight}</td>
      <td className='py-3 px-4 border-t border-gray-300 text-sm text-red-500 text-center '>
        <label  className='relative inline-flex items-center text-gray-900 gap-3 cursor-pointer'>
          <input onChange={()=> toggleAvailability(item._id)} type="checkbox"  className='sr-only peer'
          checked={item.isAvailable}

          />
          <div className="w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200"></div>
<span className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5"></span>
          </label>

      </td>
    </tr>
  ))
 }
</tbody>
       </table>
      </div>
    </div>
  )
}

export default ListRoom
