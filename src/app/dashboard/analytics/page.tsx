'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Download,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Zap,
  Users
} from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

// Mock data for charts
const revenueData = [
  { date: 'Oct 16', revenue: 240, filled: 3 },
  { date: 'Oct 17', revenue: 320, filled: 4 },
  { date: 'Oct 18', revenue: 180, filled: 2 },
  { date: 'Oct 19', revenue: 400, filled: 5 },
  { date: 'Oct 20', revenue: 280, filled: 4 },
  { date: 'Oct 21', revenue: 520, filled: 6 },
  { date: 'Oct 22', revenue: 360, filled: 4 },
  { date: 'Oct 23', revenue: 440, filled: 5 }
]

const discountData = [
  { discount: '10%', bookings: 15 },
  { discount: '20%', bookings: 32 },
  { discount: '30%', bookings: 28 },
  { discount: '40%', bookings: 12 }
]

const channelData = [
  { name: 'SMS', value: 45, color: '#8B7355' },
  { name: 'Email', value: 35, color: '#D4A574' },
  { name: 'Push', value: 20, color: '#7A9D7E' }
]

const timeSlotData = [
  { time: '6-9 AM', filled: 5 },
  { time: '9-12 PM', filled: 12 },
  { time: '12-3 PM', filled: 8 },
  { time: '3-6 PM', filled: 15 },
  { time: '6-9 PM', filled: 7 }
]

export default function AnalyticsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="text-gray-600 mt-1">Track your performance and insights</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            Last 7 Days
          </Button>
          <Button variant="outline">
            <Download className="mr-2" size={20} />
            Export Report
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-[#7A9D7E]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$2,740</div>
            <div className="flex items-center text-xs text-[#7A9D7E] mt-1">
              <TrendingUp size={12} className="mr-1" />
              +24% from last week
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Slots Filled</CardTitle>
            <Calendar className="h-4 w-4 text-[#A68968]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">33</div>
            <div className="flex items-center text-xs text-[#7A9D7E] mt-1">
              <TrendingUp size={12} className="mr-1" />
              +18% from last week
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <Zap className="h-4 w-4 text-[#D4A574]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42%</div>
            <div className="flex items-center text-xs text-[#8B7355] mt-1">
              <TrendingDown size={12} className="mr-1" />
              -3% from last week
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Discount</CardTitle>
            <Users className="h-4 w-4 text-[#A68968]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23%</div>
            <div className="flex items-center text-xs text-gray-600 mt-1">
              Optimal for conversion
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue & Slots Filled</CardTitle>
          <CardDescription>Daily performance over the last 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="revenue"
                stroke="#8B7355"
                strokeWidth={2}
                name="Revenue ($)"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="filled"
                stroke="#D4A574"
                strokeWidth={2}
                name="Slots Filled"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Discount Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Performance by Discount</CardTitle>
            <CardDescription>Which discounts drive the most bookings</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={discountData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="discount" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="bookings" fill="#8B7355" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Channel Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Channel Distribution</CardTitle>
            <CardDescription>Bookings by notification channel</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={channelData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {channelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Time Slot Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Best Time Slots</CardTitle>
            <CardDescription>When customers book most often</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={timeSlotData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="filled" fill="#D4A574" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Key Insights</CardTitle>
            <CardDescription>AI-powered recommendations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-3 p-3 bg-[#7A9D7E]/10 rounded-lg">
              <TrendingUp className="text-[#7A9D7E] flex-shrink-0" size={20} />
              <div>
                <p className="font-medium text-sm">Peak Performance</p>
                <p className="text-sm text-gray-600">
                  20% discounts are your sweet spot - highest conversion rate
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-3 bg-[#D4A574]/10 rounded-lg">
              <Zap className="text-[#D4A574] flex-shrink-0" size={20} />
              <div>
                <p className="font-medium text-sm">SMS Outperforms</p>
                <p className="text-sm text-gray-600">
                  SMS drives 45% of bookings - consider increasing allocation
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-3 bg-[#8B7355]/10 rounded-lg">
              <Calendar className="text-[#8B7355] flex-shrink-0" size={20} />
              <div>
                <p className="font-medium text-sm">Afternoon Rush</p>
                <p className="text-sm text-gray-600">
                  3-6 PM slots fill fastest - adjust pricing strategy
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
