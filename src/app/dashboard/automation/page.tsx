'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Plus,
  Zap,
  Clock,
  DollarSign,
  Mail,
  MessageSquare,
  Bell,
  Edit,
  Trash2,
  Power,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

// Mock data for demonstration
const mockRules = [
  {
    id: '1',
    name: 'Last Minute Fill',
    timeThreshold: 2,
    discount: 30,
    channels: ['sms', 'email'],
    active: true
  },
  {
    id: '2',
    name: 'Same Day Discount',
    timeThreshold: 6,
    discount: 20,
    channels: ['sms'],
    active: true
  },
  {
    id: '3',
    name: 'Next Day Special',
    timeThreshold: 24,
    discount: 15,
    channels: ['email', 'push'],
    active: false
  }
]

export default function AutomationPage() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [rules, setRules] = useState(mockRules)
  const [isInfoExpanded, setIsInfoExpanded] = useState(false)

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'sms':
        return <MessageSquare size={16} />
      case 'email':
        return <Mail size={16} />
      case 'push':
        return <Bell size={16} />
      default:
        return null
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Automation</h1>
          <p className="text-gray-600 mt-1">Set up rules to automatically fill your empty slots</p>
        </div>
        <Button
          className="bg-gradient-to-r from-[#8B7355] to-[#6B5444]"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="mr-2" size={20} />
          Create Rule
        </Button>
      </div>

      {/* Info Banner */}
      <Card className="bg-[#D4A574]/10 border-[#D4A574]/20">
        <CardHeader 
          className="cursor-pointer hover:bg-[#D4A574]/5 transition-colors"
          onClick={() => setIsInfoExpanded(!isInfoExpanded)}
        >
          <div className="flex items-start gap-3">
            <Zap className="text-[#D4A574] mt-1" size={24} />
            <div className="flex-1">
              <CardTitle className="text-[#D4A574]">How Automation Works</CardTitle>
              {isInfoExpanded && (
                <CardDescription className="text-[#D4A574]/80 mt-2">
                  When a cancellation occurs, Slottie automatically applies your rules based on how much time
                  remains until the appointment. The system sends personalized offers via your chosen channels
                  to maximize bookings.
                </CardDescription>
              )}
            </div>
            <div className="mt-1">
              {isInfoExpanded ? (
                <ChevronUp className="text-[#D4A574]" size={20} />
              ) : (
                <ChevronDown className="text-[#D4A574]" size={20} />
              )}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Automation Rules */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Your Automation Rules</h2>

        {rules.map((rule) => (
          <Card key={rule.id} className={rule.active ? '' : 'opacity-60'}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <CardTitle>{rule.name}</CardTitle>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        rule.active
                          ? 'bg-[#7A9D7E]/20 text-[#7A9D7E]'
                          : 'bg-muted/20 text-muted-foreground'
                      }`}
                    >
                      {rule.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <CardDescription className="mt-2">
                    Triggered when slot opens {rule.timeThreshold} hours or less before appointment
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <Edit size={18} />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Power size={18} />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-[#8B7355] hover:text-[#6B5444]">
                    <Trash2 size={18} />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[#8B7355]/20 flex items-center justify-center">
                    <Clock className="text-[#8B7355]" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Time Window</p>
                    <p className="font-semibold">≤ {rule.timeThreshold} hours</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[#7A9D7E]/20 flex items-center justify-center">
                    <DollarSign className="text-[#7A9D7E]" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Discount</p>
                    <p className="font-semibold">{rule.discount}% OFF</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[#D4A574]/20 flex items-center justify-center">
                    <MessageSquare className="text-[#D4A574]" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Channels</p>
                    <div className="flex gap-2 mt-1">
                      {rule.channels.map((channel) => (
                        <span
                          key={channel}
                          className="px-2 py-1 text-xs bg-[#8B7355]/20 text-[#8B7355] border border-[#8B7355]/30 rounded-md flex items-center gap-1"
                        >
                          {getChannelIcon(channel)}
                          {channel}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create Rule Modal (simplified) */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Create Automation Rule</CardTitle>
              <CardDescription>
                Define when and how to send offers for open slots
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ruleName">Rule Name</Label>
                <Input
                  id="ruleName"
                  placeholder="e.g., Last Minute Fill"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeThreshold">Time Threshold (hours)</Label>
                <Input
                  id="timeThreshold"
                  type="number"
                  placeholder="e.g., 2"
                />
                <p className="text-sm text-gray-500">
                  Trigger when appointment is this many hours away or less
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="discount">Discount Percentage</Label>
                <Input
                  id="discount"
                  type="number"
                  placeholder="e.g., 30"
                />
              </div>

              <div className="space-y-2">
                <Label>Notification Channels</Label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <MessageSquare size={16} />
                    <span>SMS</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <Mail size={16} />
                    <span>Email</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <Bell size={16} />
                    <span>Push Notification</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button className="flex-1 bg-gradient-to-r from-[#8B7355] to-[#6B5444]">
                  Create Rule
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Test Automation */}
      <Card className="bg-gradient-to-br from-[#8B7355] to-[#6B5444] text-white border-0">
        <CardHeader>
          <CardTitle>Test Your Automation</CardTitle>
          <CardDescription className="text-white/80">
            Send a test message to see how your offers will look to customers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="bg-white text-[#8B7355] hover:bg-gray-100">
            <Zap className="mr-2" size={20} />
            Send Test Offer
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
