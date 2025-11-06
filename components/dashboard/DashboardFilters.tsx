// src/components/dashboard/DashboardFilters.tsx
'use client'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Download, Search } from 'lucide-react'

interface DashboardFiltersProps {
  searchQuery: string
  setSearchQuery: (v: string) => void
  platformFilter: string
  setPlatformFilter: (v: string) => void
  responseFilter: string
  setResponseFilter: (v: string) => void
  exportToCSV: () => void
}

const PLATFORMS = ['all', 'whatsapp', 'facebook', 'instagram']
const RESPONSES = ['all', 'no_response', 'interested', 'not_interested', 'follow_up']

export default function DashboardFilters({
  searchQuery,
  setSearchQuery,
  platformFilter,
  setPlatformFilter,
  responseFilter,
  setResponseFilter,
  exportToCSV
}: DashboardFiltersProps) {
  return (
    <div className="mb-6 bg-white border rounded-lg p-4 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by name, phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <Select value={platformFilter} onValueChange={setPlatformFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Platform" />
          </SelectTrigger>
          <SelectContent>
            {PLATFORMS.map((p) => (
              <SelectItem key={p} value={p}>
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={responseFilter} onValueChange={setResponseFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Response" />
          </SelectTrigger>
          <SelectContent>
            {RESPONSES.map((r) => (
              <SelectItem key={r} value={r}>
                {r.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button onClick={exportToCSV} variant="outline" className="w-full">
          <Download className="mr-2 h-4 w-4" /> Export CSV
        </Button>
      </div>
    </div>
  )
}
