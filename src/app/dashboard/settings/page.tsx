'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Settings as SettingsIcon,
  Calendar,
  Mail,
  MessageSquare,
  CreditCard,
  Users,
  Key,
  Bell,
  Shield,
  Check,
  ExternalLink
} from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account and integrations</p>
      </div>

      {/* Account Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
          <CardDescription>Update your clinic details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="clinicName">Clinic Name</Label>
              <Input id="clinicName" defaultValue="My Wellness Clinic" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="contact@mywellness.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" defaultValue="123 Main St, City, State" />
            </div>
          </div>
          <Button className="bg-[#8B7355] hover:bg-[#6B5444]">
            Save Changes
          </Button>
        </CardContent>
      </Card>

      {/* Integrations */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Integrations</h2>

        {/* Scheduling Systems */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="text-[#8B7355]" size={24} />
              <div>
                <CardTitle>Scheduling Systems</CardTitle>
                <CardDescription>Connect your appointment calendar</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#D4A574] to-[#A68968] rounded-lg flex items-center justify-center text-white font-bold">
                  A
                </div>
                <div>
                  <p className="font-semibold">Acuity Scheduling</p>
                  <p className="text-sm text-gray-600">Sync appointments automatically</p>
                </div>
              </div>
              <Button variant="outline">
                Connect
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#8B7355] to-[#6B5444] rounded-lg flex items-center justify-center text-white font-bold">
                  M
                </div>
                <div>
                  <p className="font-semibold">MindBody</p>
                  <p className="text-sm text-gray-600">Connect wellness studio software</p>
                </div>
              </div>
              <Button variant="outline">
                Connect
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-black to-gray-800 rounded-lg flex items-center justify-center text-white font-bold">
                  S
                </div>
                <div>
                  <p className="font-semibold">Square Appointments</p>
                  <p className="text-sm text-gray-600">Sync with Square booking</p>
                </div>
              </div>
              <Button variant="outline">
                Connect
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Messaging */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <MessageSquare className="text-[#D4A574]" size={24} />
              <div>
                <CardTitle>Messaging Services</CardTitle>
                <CardDescription>Configure SMS and email notifications</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-4 border rounded-lg bg-[#7A9D7E]/10 border-[#7A9D7E]/20">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#8B7355] to-[#6B5444] rounded-lg flex items-center justify-center text-white font-bold">
                  T
                </div>
                <div>
                  <p className="font-semibold">Twilio SMS</p>
                  <p className="text-sm text-gray-600">Connected • 145 messages sent</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Check className="text-[#7A9D7E]" size={20} />
                <Button variant="outline" size="sm">
                  Configure
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#D4A574] to-[#A68968] rounded-lg flex items-center justify-center text-white font-bold">
                  S
                </div>
                <div>
                  <p className="font-semibold">SendGrid Email</p>
                  <p className="text-sm text-gray-600">Send professional email offers</p>
                </div>
              </div>
              <Button variant="outline">
                Connect
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Payment */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CreditCard className="text-[#7A9D7E]" size={24} />
              <div>
                <CardTitle>Payment & Billing</CardTitle>
                <CardDescription>Manage your subscription and payment method</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg bg-[#8B7355]/10 border-[#8B7355]/20">
              <div>
                <p className="font-semibold">Current Plan: Starter</p>
                <p className="text-sm text-gray-600">$49/month • Renews on Nov 23, 2025</p>
              </div>
              <Button variant="outline">
                Upgrade to Pro
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#8B7355] to-[#6B5444] rounded-lg flex items-center justify-center text-white">
                  <CreditCard size={24} />
                </div>
                <div>
                  <p className="font-semibold">Payment Method</p>
                  <p className="text-sm text-gray-600">•••• •••• •••• 4242</p>
                </div>
              </div>
              <Button variant="outline">
                Update
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Team Management */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Users className="text-[#A68968]" size={24} />
              <div>
                <CardTitle>Team Management</CardTitle>
                <CardDescription>Invite team members to collaborate</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B7355] to-[#6B5444] flex items-center justify-center text-white font-semibold">
                  JD
                </div>
                <div>
                  <p className="font-semibold">John Doe</p>
                  <p className="text-sm text-gray-600">Owner • john@example.com</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-[#8B7355]/20 text-[#8B7355] rounded-full text-sm font-medium">
                Owner
              </span>
            </div>

            <Button variant="outline" className="w-full">
              <Users className="mr-2" size={18} />
              Invite Team Member
            </Button>
          </CardContent>
        </Card>

        {/* API Keys */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Key className="text-gray-600" size={24} />
              <div>
                <CardTitle>API Keys</CardTitle>
                <CardDescription>Manage your API access tokens</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-4 border rounded-lg bg-gray-50">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold">Production API Key</p>
                <Button variant="ghost" size="sm">
                  <ExternalLink size={16} />
                </Button>
              </div>
              <code className="text-sm text-gray-600 font-mono">
                sk_live_••••••••••••••••4242
              </code>
            </div>

            <Button variant="outline" className="w-full">
              Generate New Key
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="text-[#D4A574]" size={24} />
            <div>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose what notifications you receive</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
            <div>
              <p className="font-medium">Slot Filled</p>
              <p className="text-sm text-gray-600">Get notified when a slot is booked</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
          </label>

          <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
            <div>
              <p className="font-medium">Daily Summary</p>
              <p className="text-sm text-gray-600">Receive daily performance report</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
          </label>

          <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
            <div>
              <p className="font-medium">Marketing Tips</p>
              <p className="text-sm text-gray-600">Get optimization suggestions</p>
            </div>
            <input type="checkbox" className="w-5 h-5 rounded" />
          </label>
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="text-[#8B7355]" size={24} />
            <div>
              <CardTitle>Security</CardTitle>
              <CardDescription>Manage your account security</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full justify-start">
            Change Password
          </Button>
          <Button variant="outline" className="w-full justify-start">
            Enable Two-Factor Authentication
          </Button>
          <Button variant="outline" className="w-full justify-start text-[#8B7355] hover:text-[#6B5444]">
            Delete Account
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
