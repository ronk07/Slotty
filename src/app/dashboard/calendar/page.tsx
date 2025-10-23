'use client'

import React, { useState } from 'react'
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
  const [currentTime, setCurrentTime] = useState(new Date())
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day')

  // Update current time every minute
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000) // Update every minute

    return () => clearInterval(timer)
  }, [])

  // Get the start of the week (Sunday)
  const getWeekStart = (date: Date) => {
    const start = new Date(date)
    start.setDate(date.getDate() - date.getDay())
    start.setHours(0, 0, 0, 0)
    return start
  }

  // Get all 7 days of the current week
  const getWeekDays = (date: Date) => {
    const start = getWeekStart(date)
    return Array.from({ length: 7 }, (_, i) => {
      const day = new Date(start)
      day.setDate(start.getDate() + i)
      return day
    })
  }

  const weekDays = getWeekDays(selectedDate)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'booked':
        return 'bg-[#7A9D7E]/20 text-[#4A5D4A] border-[#7A9D7E]/30'
      case 'open':
        return 'bg-[#D4A574]/20 text-[#8B6F47] border-[#D4A574]/30'
      case 'canceled':
        return 'bg-[#8B7355]/20 text-[#5C4A3A] border-[#8B7355]/30'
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
              <Button 
                variant={viewMode === 'day' ? 'default' : 'outline'}
                onClick={() => setViewMode('day')}
              >
                Day
              </Button>
              <Button 
                variant={viewMode === 'week' ? 'default' : 'outline'}
                onClick={() => setViewMode('week')}
              >
                Week
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Schedule View */}
      <Card>
        <CardHeader>
          <CardTitle>
            {viewMode === 'day' ? 'Today\'s Schedule' : 'Weekly Schedule'}
          </CardTitle>
          <CardDescription>
            {viewMode === 'day' 
              ? `${mockAppointments.length} appointments scheduled`
              : `Week of ${weekDays[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${weekDays[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          {viewMode === 'day' ? (
            // Day View
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border rounded-lg overflow-hidden">
              {/* Time column */}
              <div className="lg:col-span-2 bg-muted/20 p-4">
                <div className="space-y-1">
                  {Array.from({ length: 24 }, (_, i) => {
                    const hour = i
                    const timeString = hour === 0 ? '12:00 AM' : 
                                     hour < 12 ? `${hour}:00 AM` :
                                     hour === 12 ? '12:00 PM' : 
                                     `${hour - 12}:00 PM`
                    return (
                      <div key={hour} className="h-20 flex items-center text-sm text-muted-foreground">
                        {timeString}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Schedule column */}
              <div className="lg:col-span-10 relative">
                <div className="absolute inset-0">
                  {/* Current time indicator line */}
                  {(() => {
                    const now = currentTime
                    const currentHour = now.getHours()
                    const currentMinute = now.getMinutes()
                    const currentHourPosition = currentHour * 80 // 80px per hour
                    const minuteOffset = (currentMinute / 60) * 80 // Offset within the hour
                    const linePosition = currentHourPosition + minuteOffset
                    
                    return (
                      <div 
                        className="absolute left-0 right-0 z-10 pointer-events-none"
                        style={{ top: `${linePosition}px` }}
                      >
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-red-500 rounded-full -ml-1.5"></div>
                          <div className="h-0.5 bg-red-500 flex-1"></div>
                        </div>
                      </div>
                    )
                  })()}
                  
                  {Array.from({ length: 24 }, (_, i) => {
                    const hour = i
                    const hourAppointments = mockAppointments.filter(apt => {
                      const aptHour = parseInt(apt.time.split(':')[0])
                      return aptHour === hour
                    })

                    return (
                      <div key={hour} className="h-20 border-b border-border/50 relative">
                        {hourAppointments.length > 0 ? (
                          hourAppointments.map((appointment, index) => (
                            <div
                              key={`${appointment.id}-${index}`}
                              className={`absolute inset-0 m-1 rounded-md p-2 ${getStatusColor(appointment.status)} flex flex-col overflow-hidden`}
                            >
                              {/* Top row with time and status */}
                              <div className="flex items-center justify-between mb-1 flex-shrink-0">
                                <div className="flex items-center gap-1 min-w-0">
                                  <span className="font-semibold text-xs whitespace-nowrap text-[#FFFFF]">{appointment.time}</span>
                                  <span className="px-1.5 py-0.5 text-xs rounded-full bg-white/50 capitalize whitespace-nowrap text-[#FFFFF]">
                                    {appointment.status}
                                  </span>
                                </div>
                                <div className="flex gap-1 flex-shrink-0">    
                                  {appointment.status === 'open' && (
                                    <Button size="sm" className="bg-[#8B7355] hover:bg-[#6B5444] text-xs px-1.5 py-0.5 h-4">
                                      Send
                                    </Button>
                                  )}
                                  {appointment.status === 'canceled' && (
                                    <Button size="sm" variant="outline" className="text-xs px-1.5 py-0.5 h-4">
                                      Re-open
                                    </Button>
                                  )}
                                  {appointment.status === 'booked' && (
                                    <Button size="sm" variant="outline" className="text-xs px-1.5 py-0.5 h-4">
                                      View
                                    </Button>
                                  )}
                                </div>
                              </div>
                              
                              {/* Service name */}
                              <p className="font-medium text-xs mb-1 truncate flex-shrink-0 text-[#D4A574]">{appointment.service}</p>
                              
                              {/* Customer and price row */}
                              <div className="flex items-center justify-between flex-shrink-0 -mt-0.5">
                                <div className="flex-1 min-w-0 mr-2">
                                  {appointment.customer && (
                                    <p className="text-xs truncate text-[#D4A574]">{appointment.customer}</p>
                                  )}
                                </div>
                                <div className="flex items-center gap-1 flex-shrink-0">
                                  <span className="text-xs font-medium text-[#D4A574]">${appointment.price}</span>
                                  {appointment.discount && (
                                    <span className="text-xs bg-[#8B7355] text-white px-1 py-0.5 rounded">
                                      {appointment.discount}%
                                    </span>
                                  )}
                                </div>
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
          ) : (
            // Week View
            <div className="border rounded-lg overflow-hidden">
              {/* Week header with day names */}
              <div className="grid grid-cols-8 bg-muted/20 border-b">
                <div className="p-3 text-sm font-medium text-muted-foreground">Time</div>
                {weekDays.map((day, index) => (
                  <div key={index} className="p-3 text-center border-l border-border/50">
                    <div className="text-sm font-medium">
                      {day.toLocaleDateString('en-US', { weekday: 'short' })}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Week grid with hourly slots */}
              <div className="grid grid-cols-8">
                {/* Time column */}
                <div className="bg-muted/10">
                  {Array.from({ length: 24 }, (_, i) => {
                    const hour = i
                    const timeString = hour === 0 ? '12:00 AM' : 
                                     hour < 12 ? `${hour}:00 AM` :
                                     hour === 12 ? '12:00 PM' : 
                                     `${hour - 12}:00 PM`
                    return (
                      <div key={hour} className="h-24 border-b border-border/30 p-2 text-xs text-muted-foreground flex items-center">
                        {timeString}
                      </div>
                    )
                  })}
                </div>

                {/* Day columns */}
                {weekDays.map((day, dayIndex) => (
                  <div key={dayIndex} className="border-l border-border/50 relative">
                    {Array.from({ length: 24 }, (_, hourIndex) => {
                      const hour = hourIndex
                      // For demo purposes, show appointments on specific days
                      const dayAppointments = mockAppointments.filter(apt => {
                        const aptHour = parseInt(apt.time.split(':')[0])
                        return aptHour === hour && dayIndex === 0 // Show appointments only on first day for demo
                      })

                      return (
                        <div key={hour} className="h-24 border-b border-border/30 relative">
                          {dayAppointments.length > 0 ? (
                            dayAppointments.map((appointment, index) => (
                              <div
                                key={`${appointment.id}-${index}`}
                                className={`absolute inset-0 m-0.5 rounded-sm p-1 ${getStatusColor(appointment.status)} flex flex-col overflow-hidden`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-semibold text-xs text-[#FFFFF]">{appointment.time}</span>
                                  <span className="text-xs bg-white/50 px-1 rounded text-xs text-[#FFFFF]">
                                    {appointment.status}
                                  </span>
                                </div>
                                <div className="flex-1 flex flex-col justify-center">
                                  <p className="text-xs truncate font-medium text-[#D4A574] text-center">{appointment.service}</p>
                                  {appointment.customer && (
                                    <p className="text-xs truncate text-[#D4A574] text-center">{appointment.customer}</p>
                                  )}
                                </div>
                                <div className="flex items-center justify-between mt-auto">
                                  <span className="text-xs text-[#D4A574]">${appointment.price}</span>
                                  {appointment.discount && (
                                    <span className="text-xs bg-[#8B7355] text-white px-1 rounded">
                                      {appointment.discount}%
                                    </span>
                                  )}
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="h-full flex items-center justify-center">
                              <div className="text-center text-muted-foreground opacity-50">
                                <div className="text-xs">Available</div>
                              </div>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
