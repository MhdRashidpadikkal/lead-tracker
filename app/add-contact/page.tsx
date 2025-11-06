'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

const PLATFORMS = ['whatsapp', 'facebook', 'instagram'] as const
const RESPONSES = ['no_response', 'interested', 'not_interested', 'follow_up'] as const
const CONTACT_PERSONS = ['Rashid', 'Anaswar', 'Siyad', 'Mrithul', 'Unais', 'Biju', 'Other'] as const

export default function AddContact() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    platform: '' as 'whatsapp' | 'facebook' | 'instagram' | '',
    profile_name: '',
    profile_url: '',
    phone: '',
    business_name: '',
    contact_person: '',
    response: 'no_response' as 'no_response' | 'interested' | 'not_interested' | 'follow_up',
    notes: '',
  })

  async function checkDuplicate(phone: string, profileName: string) {
    if (!phone && !profileName) return null

    let query = supabase.from('contacts').select('*')
    
    if (phone && profileName) {
      // Check if either phone or profile_name matches
      query = query.or(`phone.ilike.%${phone}%,profile_name.ilike.%${profileName}%`)
    } else if (phone) {
      query = query.ilike('phone', `%${phone}%`)
    } else if (profileName) {
      query = query.ilike('profile_name', `%${profileName}%`)
    }

    const { data, error } = await query

    if (error) {
      console.error('Error checking duplicate:', error)
      return null
    }

    if (data && data.length > 0) {
      const existing = data[0]
      const contactedDate = new Date(existing.contacted_at).toLocaleDateString()
      return `🟡 Already contacted by ${existing.contact_person} on ${contactedDate}.`
    }

    return null
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setDuplicateWarning(null)

    // Check for duplicates
    const warning = await checkDuplicate(formData.phone, formData.profile_name)
    if (warning) {
      setDuplicateWarning(warning)
      setLoading(false)
      return
    }

    try {
      const { error } = await supabase
        .from('contacts')
        .insert({
          platform: formData.platform,
          profile_name: formData.profile_name || null,
          profile_url: formData.profile_url || null,
          phone: formData.phone || null,
          business_name: formData.business_name || null,
          contact_person: formData.contact_person,
          response: formData.response,
          notes: formData.notes || null,
        })

      if (error) throw error

      // Reset form and redirect
      setFormData({
        platform: '' as any,
        profile_name: '',
        profile_url: '',
        phone: '',
        business_name: '',
        contact_person: '',
        response: 'no_response',
        notes: '',
      })
      
      router.push('/')
    } catch (error: any) {
      console.error('Error adding contact:', error)
      alert('Failed to add contact: ' + (error.message || 'Unknown error'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Link href="/" className="inline-flex items-center text-blue-600 hover:underline mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>Add New Contact</CardTitle>
          <CardDescription>Enter details for a new reseller contact</CardDescription>
        </CardHeader>
        <CardContent>
          {duplicateWarning && (
            <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-md text-yellow-800">
              {duplicateWarning}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="platform">Platform *</Label>
                <Select
                  value={formData.platform}
                  onValueChange={(value) => setFormData({ ...formData, platform: value as any })}
                  required
                >
                  <SelectTrigger id="platform">
                    <SelectValue placeholder="Select platform" />
                  </SelectTrigger>
                  <SelectContent>
                    {PLATFORMS.map(p => (
                      <SelectItem key={p} value={p}>
                        {p.charAt(0).toUpperCase() + p.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="contact_person">Contact Person *</Label>
                <Select
                  value={formData.contact_person}
                  onValueChange={(value) => setFormData({ ...formData, contact_person: value })}
                  required
                >
                  <SelectTrigger id="contact_person">
                    <SelectValue placeholder="Select team member" />
                  </SelectTrigger>
                  <SelectContent>
                    {CONTACT_PERSONS.map(p => (
                      <SelectItem key={p} value={p}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="profile_name">Profile Name</Label>
              <Input
                id="profile_name"
                value={formData.profile_name}
                onChange={(e) => setFormData({ ...formData, profile_name: e.target.value })}
                placeholder="Profile or business name"
              />
            </div>

            <div>
              <Label htmlFor="profile_url">Profile URL</Label>
              <Input
                id="profile_url"
                type="text"
                value={formData.profile_url}
                onChange={(e) => setFormData({ ...formData, profile_url: e.target.value })}
                placeholder="https://..."
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91..."
              />
            </div>

            <div>
              <Label htmlFor="business_name">Business Name (optional)</Label>
              <Input
                id="business_name"
                value={formData.business_name}
                onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
                placeholder="Business or company name"
              />
            </div>

            <div>
              <Label htmlFor="response">Response</Label>
              <Select
                value={formData.response}
                onValueChange={(value) => setFormData({ ...formData, response: value as any })}
              >
                <SelectTrigger id="response">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {RESPONSES.map(r => (
                    <SelectItem key={r} value={r}>
                      {r.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="notes">Notes</Label>
              <textarea
                id="notes"
                className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Additional notes about this contact..."
              />
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push('/')}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" disabled={loading} className="flex-1">
                {loading ? 'Adding...' : 'Add Contact'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

