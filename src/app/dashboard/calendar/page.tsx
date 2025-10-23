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
        return 'bg-[#7A9D7E]/20 text-[#7A9D7E] border-[#7A9D7E]/30'
      case 'open':
        return 'bg-[#D4A574]/20 text-[#D4A574] border-[#D4A574]/30'
      case 'canceled':
        return 'bg-[#8B7355]/20 text-[#8B7355] border-[#8B7355]/30'
      default:
        return 'bg-muted/20 text-muted-foreground border-muted/30'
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
        <Button className="bg-gradient-to-r from-[#8B7355] to-[#6B5444]">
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

      {/* Today's Schedule - Hourly View */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Schedule</CardTitle>
          <CardDescription>
            {mockAppointments.length} appointments scheduled
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border rounded-lg overflow-hidden">
            {/* Time column */}
            <div className="lg:col-span-2 bg-muted/20 p-4">
              <div className="space-y-1">
                {Array.from({ length: 24 }, (_, i) => {
                  const hour = i
                  const timeString = `${hour.toString().padStart(2, '0')}:00`
                  return (
                    <div key={hour} className="h-16 flex items-center text-sm text-muted-foreground">
                      {timeString}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Schedule column */}
            <div className="lg:col-span-10 relative">
              <div className="absolute inset-0">
                {Array.from({ length: 24 }, (_, i) => {
                  const hour = i
                  const timeString = `${hour.toString().padStart(2, '0')}:00`
                  
                  // Find appointments for this hour
                  const hourAppointments = mockAppointments.filter(apt => {
                    const aptHour = parseInt(apt.time.split(':')[0])
                    return aptHour === hour
                  })

                  return (
                    <div key={hour} className="h-16 border-b border-border/50 relative">
                      {hourAppointments.length > 0 ? (
                        hourAppointments.map((appointment, index) => (
                          <div
                            key={`${appointment.id}-${index}`}
                            className={`absolute inset-0 m-1 rounded-md p-2 ${getStatusColor(appointment.status)} flex items-center justify-between`}
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-sm">{appointment.time}</span>
                                <span className="px-2 py-0.5 text-xs rounded-full bg-white/50 capitalize">
                                  {appointment.status}
                                </span>
                              </div>
                              <p className="font-medium text-sm truncate">{appointment.service}</p>
                              {appointment.customer && (
                                <p className="text-xs truncate">{appointment.customer}</p>
                              )}
                              <div className="flex items-center gap-1 mt-1">
                                <DollarSign size={12} />
                                <span className="text-xs font-medium">${appointment.price}</span>
                                {appointment.discount && (
                                  <span className="text-xs bg-[#8B7355] text-white px-1 py-0.5 rounded">
                                    {appointment.discount}% OFF
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="flex gap-1 ml-2">
                              {appointment.status === 'open' && (
                                <Button size="sm" className="bg-[#8B7355] hover:bg-[#6B5444] text-xs px-2 py-1 h-6">
                                  Send Offer
                                </Button>
                              )}
                              {appointment.status === 'canceled' && (
                                <Button size="sm" variant="outline" className="text-xs px-2 py-1 h-6">
                                  Re-open
                                </Button>
                              )}
                              {appointment.status === 'booked' && (
                                <Button size="sm" variant="outline" className="text-xs px-2 py-1 h-6">
                                  View
                                </Button>
                              )}
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="h-full flex items-center justify-center">
                          <div className="text-center text-muted-foreground">
                            <div className="text-xs">Available</div>
                            <div className="text-xs opacity-50">Click to book</div>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
