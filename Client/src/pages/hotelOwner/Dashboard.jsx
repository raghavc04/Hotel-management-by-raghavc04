import React, { useEffect } from 'react' // eslint-disable-line
import Title from '@/components/Title'
import { assets } from '@/assets/assets'
import { useState } from 'react'
import { useAppContext } from '@/context/AppContext'


const Dashboard = () => {
  const {currency, user, getToken, toast, axios} = useAppContext()
  const [dashboardData, setDashboardData] = useState({
    bookings: [],
    totalBookings: 0,
    totalRevenue: 0
  })

  const fetchDashboardData = async () => {
    try {
      const {data} = await axios.get('/api/bookings/hotelOwner', {
        headers: {
          'Authorization': `Bearer ${await getToken()}`
        }
      })
      if (data.success) {
        setDashboardData(data.dashboardData)
      }else{
        toast.error(data.message)
      }
    } catch (error) {

      toast.error(error.response.data.message)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [user])

  return (
    <div>
        <Title align='left' font='outfit' title='Dashboard' subTitle='Monitor your room listings, track bookings, and manage your properties all in one place. Stay updated with real-time insights and analytics.' />
        <div className='flex my-9 gap-4'>
          {/* Total Bookigs */}
          <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
          <img src={assets.totalBookingIcon} alt="Total Bookings" className='max-sm:hidden h-10' />
          <div className='flex flex-col sm:ml-4 font-medium'>
            <p className='text-blue-500 text-lg'>Total Bookings</p>
            <p className='text-neutral-400 text-base'>{dashboardData.totalBookings}</p>
          </div>

          </div>
          {/* total revenue */}
           <div className='bg-primary/3 border border-primary/10 rounded flex p-4 pr-8'>
          <img src={assets.totalRevenueIcon} alt="Total Revenue Icon" className='max-sm:hidden h-10' />
          <div className='flex flex-col sm:ml-4 font-medium'>
            <p className='text-blue-500 text-lg'>Total Revenue</p>
            <p className='text-neutral-400 text-base'> {currency} {dashboardData.totalRevenue}</p>
          </div>

          </div>

        </div>
        {/* Recent Bookings */}
        <h2 className='text-xl text-blue-950/70 font-medium mb-5'>Recent Bookings</h2>
        <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll'>
          <table className='w-full'>
             <thead className='bg-gray-50'>
              <tr>
                <th className='py-3 px-4 text-gray-800 font-medium'>User Name </th>
                <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Room Name</th>
                <th className='py-3 px-4 text-gray-800 font-medium text-center'>Total Amount</th>
                <th className='py-3 px-4 text-gray-800 font-medium'>Payment Status</th>

              </tr>
             </thead>
             <tbody  className='text-sm'>
              {dashboardData.bookings.map((item,index)=>(
                <tr key={index}>
                  <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{item.user.name}</td>
                  <td className='py-3 px-4 max-sm:hidden border-t border-gray-300'>{item.room.roomType}</td>
                  <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-center'>{currency} {item.totalPrice}</td>
                  <td className='py-3 px-4 border-t border-gray-300 flex'>
                   <button className={item.isPaid ? 'bg-green-500 text-white px-4 py-2 rounded' : 'bg-red-500 text-white px-4 py-2 rounded'}>
                    {item.isPaid ? 'Completed' : 'Pending'}
                   </button>
                  </td>
                </tr>
              ))}

             </tbody>
          </table>

        </div>
    </div>
  )
}

export default Dashboard
