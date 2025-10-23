'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Calendar,
  DollarSign,
  TrendingUp,
  Users,
  Clock,
  Zap
} from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0">
        <CardHeader>
          <CardTitle className="text-2xl">Welcome to Slottie!</CardTitle>
          <CardDescription className="text-white/90">
            Get started by connecting your calendar to begin filling empty slots automatically.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="bg-white text-purple-600 hover:bg-gray-100">
            <Calendar className="mr-2" size={20} />
            Connect Calendar
          </Button>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Slots Filled
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground">
              +0% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Revenue Recovered
            </CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$0</div>
            <p className="text-xs text-muted-foreground">
              +0% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Conversion Rate
            </CardTitle>
            <Zap className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0%</div>
            <p className="text-xs text-muted-foreground">
              Offers sent to bookings
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Customers
            </CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground">
              Ready to receive offers
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks to get started</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              <Calendar className="mr-2" size={20} />
              Connect Scheduling System
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Zap className="mr-2" size={20} />
              Set Up Automation Rules
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Users className="mr-2" size={20} />
              Import Customer List
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest automated actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center py-8 text-gray-500">
              <div className="text-center">
                <Clock size={48} className="mx-auto mb-2 opacity-50" />
                <p>No activity yet</p>
                <p className="text-sm mt-1">
                  Connect your calendar to start tracking
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Setup Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Setup Progress</CardTitle>
          <CardDescription>Complete these steps to maximize your results</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-semibold">
              ✓
            </div>
            <div className="flex-1">
              <p className="font-medium">Create your account</p>
              <p className="text-sm text-gray-500">You're all set up!</p>
            </div>
          </div>
          <div className="flex items-center gap-4 opacity-50">
            <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center font-semibold">
              2
            </div>
            <div className="flex-1">
              <p className="font-medium">Connect your calendar</p>
              <p className="text-sm text-gray-500">Link Acuity, MindBody, or Square</p>
            </div>
          </div>
          <div className="flex items-center gap-4 opacity-50">
            <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center font-semibold">
              3
            </div>
            <div className="flex-1">
              <p className="font-medium">Set up automation rules</p>
              <p className="text-sm text-gray-500">Define when and how to send offers</p>
            </div>
          </div>
          <div className="flex items-center gap-4 opacity-50">
            <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center font-semibold">
              4
            </div>
            <div className="flex-1">
              <p className="font-medium">Add your customers</p>
              <p className="text-sm text-gray-500">Import or manually add customer contacts</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
