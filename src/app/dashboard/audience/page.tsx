'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Plus,
  Upload,
  Mail,
  Phone,
  MapPin,
  Search,
  Filter,
  MoreVertical,
  UserPlus
} from 'lucide-react'

// Mock data for demonstration
const mockCustomers = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    phone: '+1 (555) 123-4567',
    distance: '0.5 mi',
    lastVisit: '2025-10-15',
    totalBookings: 12
  },
  {
    id: '2',
    name: 'Mike Chen',
    email: 'mike@example.com',
    phone: '+1 (555) 234-5678',
    distance: '1.2 mi',
    lastVisit: '2025-10-10',
    totalBookings: 8
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily@example.com',
    phone: '+1 (555) 345-6789',
    distance: '2.1 mi',
    lastVisit: '2025-09-28',
    totalBookings: 15
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david@example.com',
    phone: '+1 (555) 456-7890',
    distance: '0.8 mi',
    lastVisit: '2025-10-20',
    totalBookings: 5
  },
  {
    id: '5',
    name: 'Lisa Anderson',
    email: 'lisa@example.com',
    phone: '+1 (555) 567-8901',
    distance: '1.5 mi',
    lastVisit: '2025-10-18',
    totalBookings: 20
  }
]

export default function AudiencePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTab, setSelectedTab] = useState('all')

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Audience</h1>
          <p className="text-gray-600 mt-1">Manage your customer base and reach</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="mr-2" size={20} />
            Import CSV
          </Button>
          <Button className="bg-gradient-to-r from-purple-600 to-blue-600">
            <Plus className="mr-2" size={20} />
            Add Customer
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Customers</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{mockCustomers.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Nearby (≤2 mi)</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">
              {mockCustomers.filter(c => parseFloat(c.distance) <= 2).length}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>On Waitlist</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">0</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Active This Month</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-600">4</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Search customers by name or email..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Filter className="mr-2" size={20} />
                Filters
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mt-4 border-b">
            <button
              className={`px-4 py-2 font-medium ${
                selectedTab === 'all'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => setSelectedTab('all')}
            >
              All Customers
            </button>
            <button
              className={`px-4 py-2 font-medium ${
                selectedTab === 'nearby'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => setSelectedTab('nearby')}
            >
              Nearby
            </button>
            <button
              className={`px-4 py-2 font-medium ${
                selectedTab === 'waitlist'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => setSelectedTab('waitlist')}
            >
              Waitlist
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Customers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Customers</CardTitle>
          <CardDescription>
            {filteredCustomers.length} customer{filteredCustomers.length !== 1 ? 's' : ''} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredCustomers.map((customer) => (
              <div
                key={customer.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-semibold text-lg">
                    {customer.name.split(' ').map(n => n[0]).join('')}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900">{customer.name}</p>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Mail size={14} />
                        {customer.email}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone size={14} />
                        {customer.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {customer.distance} away
                      </span>
                    </div>
                  </div>

                  <div className="hidden md:block text-right">
                    <p className="text-sm text-gray-600">Last Visit</p>
                    <p className="font-medium">{customer.lastVisit}</p>
                  </div>

                  <div className="hidden md:block text-right">
                    <p className="text-sm text-gray-600">Total Bookings</p>
                    <p className="font-medium">{customer.totalBookings}</p>
                  </div>
                </div>

                <div className="flex gap-2 ml-4">
                  <Button size="sm" variant="outline">
                    Send Offer
                  </Button>
                  <Button size="sm" variant="ghost">
                    <MoreVertical size={16} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-gradient-to-br from-purple-600 to-blue-600 text-white border-0">
        <CardHeader>
          <CardTitle>Build Your Audience</CardTitle>
          <CardDescription className="text-white/80">
            Import existing customers or integrate with your CRM to get started
          </CardDescription>
        </CardHeader>
        <CardContent className="flex gap-3">
          <Button className="bg-white text-purple-600 hover:bg-gray-100">
            <Upload className="mr-2" size={20} />
            Import Contacts
          </Button>
          <Button variant="outline" className="text-white border-white hover:bg-white/10">
            <UserPlus className="mr-2" size={20} />
            Connect CRM
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
