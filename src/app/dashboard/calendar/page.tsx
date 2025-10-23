'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Calendar as CalendarIcon,
  Plus,
  ChevronLeft,
  ChevronRight,
  Clock,
  DollarSign
} from 'lucide-react'

// Mock data for demonstration
const mockAppointments = [
  {
    id: '1',
    time: '9:00 AM',
    date: '2025-10-23',
    service: 'Massage Therapy',
    status: 'booked',
    price: 80,
    customer: 'John Doe'
  },
  {
    id: '2',
    time: '11:00 AM',
    date: '2025-10-23',
    service: 'Yoga Session',
    status: 'open',
    price: 50,
    discount: 20
  },
  {
    id: '3',
    time: '2:00 PM',
    date: '2025-10-23',
    service: 'Physical Therapy',
    status: 'canceled',
    price: 100,
    customer: 'Jane Smith'
  },
  {
    id: '4',
    time: '4:00 PM',
    date: '2025-10-23',
    service: 'Massage Therapy',
    status: 'booked',
    price: 80,
    customer: 'Mike Johnson'
  }
]

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState(new Date())

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'booked':
        return 'bg-green-100 text-green-700 border-green-200'
      case 'open':
        return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'canceled':
        return 'bg-red-100 text-red-700 border-red-200'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Calendar</h1>
          <p className="text-gray-600 mt-1">Manage your appointments and availability</p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-blue-600">
          <Plus className="mr-2" size={20} />
          Add Manual Slot
        </Button>
      </div>

      {/* Calendar Navigation */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon">
                <ChevronLeft size={20} />
              </Button>
              <div className="text-center">
                <CardTitle className="text-xl">
                  {selectedDate.toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric'
                  })}
                </CardTitle>
                <CardDescription>
                  {selectedDate.toLocaleDateString('en-US', {
                    weekday: 'long',
                    day: 'numeric'
                  })}
                </CardDescription>
              </div>
              <Button variant="outline" size="icon">
                <ChevronRight size={20} />
              </Button>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Day</Button>
              <Button variant="outline">Week</Button>
              <Button variant="outline">Month</Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Appointments List */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>
                {mockAppointments.length} appointments scheduled
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className={`p-4 rounded-lg border-2 ${getStatusColor(appointment.status)}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock size={16} />
                        <span className="font-semibold">{appointment.time}</span>
                        <span className="px-2 py-0.5 text-xs rounded-full bg-white/50 capitalize">
                          {appointment.status}
                        </span>
                      </div>
                      <p className="font-medium text-gray-900">{appointment.service}</p>
                      {appointment.customer && (
                        <p className="text-sm mt-1">Customer: {appointment.customer}</p>
                      )}
                      <div className="flex items-center gap-2 mt-2">
                        <DollarSign size={14} />
                        <span className="text-sm font-medium">${appointment.price}</span>
                        {appointment.discount && (
                          <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded">
                            {appointment.discount}% OFF
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {appointment.status === 'open' && (
                        <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                          Send Offer
                        </Button>
                      )}
                      {appointment.status === 'canceled' && (
                        <Button size="sm" variant="outline">
                          Re-open
                        </Button>
                      )}
                      {appointment.status === 'booked' && (
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats & Actions */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Booked</p>
                <p className="text-2xl font-bold text-green-600">2</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Open Slots</p>
                <p className="text-2xl font-bold text-blue-600">1</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Canceled</p>
                <p className="text-2xl font-bold text-red-600">1</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Potential Revenue</p>
                <p className="text-2xl font-bold text-purple-600">$150</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-600 to-blue-600 text-white border-0">
            <CardHeader>
              <CardTitle>Calendar Sync</CardTitle>
              <CardDescription className="text-white/80">
                Connect your scheduling system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-white text-purple-600 hover:bg-gray-100">
                <CalendarIcon className="mr-2" size={20} />
                Connect Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
