// src/components/dashboard/DashboardSummary.tsx
'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, ThumbsUp, Clock, TrendingUp } from 'lucide-react'

interface DashboardSummaryProps {
  totalContacts: number
  interestedLeads: number
  followUps: number
}

export default function DashboardSummary({
  totalContacts,
  interestedLeads,
  followUps
}: DashboardSummaryProps) {
  const conversionRate =
    totalContacts === 0 ? 0 : Math.round((interestedLeads / totalContacts) * 100)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-none shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <CardDescription>Total Contacts</CardDescription>
          <Users className="h-5 w-5 text-blue-600" />
        </CardHeader>
        <CardContent>
          <CardTitle className="text-3xl font-bold text-blue-800">{totalContacts}</CardTitle>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-50 to-green-100 border-none shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <CardDescription>Interested Leads</CardDescription>
          <ThumbsUp className="h-5 w-5 text-green-600" />
        </CardHeader>
        <CardContent>
          <CardTitle className="text-3xl font-bold text-green-800">{interestedLeads}</CardTitle>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-none shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <CardDescription>Follow-ups Pending</CardDescription>
          <Clock className="h-5 w-5 text-yellow-600" />
        </CardHeader>
        <CardContent>
          <CardTitle className="text-3xl font-bold text-yellow-800">{followUps}</CardTitle>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-none shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <CardDescription>Conversion Rate</CardDescription>
          <TrendingUp className="h-5 w-5 text-purple-600" />
        </CardHeader>
        <CardContent>
          <CardTitle className="text-3xl font-bold text-purple-800">
            {conversionRate}%
          </CardTitle>
        </CardContent>
      </Card>
    </div>
  )
}
