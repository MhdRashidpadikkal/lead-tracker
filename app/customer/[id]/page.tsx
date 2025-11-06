'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { supabase, type Contact } from '@/lib/supabaseClient'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, MessageCircle, Phone } from 'lucide-react'

export default function CustomerViewPage() {
  const { id } = useParams()
  const router = useRouter()

  const [contact, setContact] = useState<Contact | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) fetchContact()
  }, [id])

  async function fetchContact() {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw error
      setContact(data)
    } catch (err) {
      console.error('Error fetching contact:', err)
    } finally {
      setLoading(false)
    }
  }

  function handleWhatsAppRedirect(phone: string) {
    if (!phone) {
      alert('No phone number available')
      return
    }

    // Clean number and ensure +91 prefix
    const normalized = phone.startsWith('+91') ? phone : `+91${phone}`
    const numberOnly = normalized.replace(/\D/g, '')

    const url = `https://wa.me/${numberOnly}`
    window.open(url, '_blank')
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-10 text-center text-gray-600">
        Loading customer details...
      </div>
    )
  }

  if (!contact) {
    return (
      <div className="container mx-auto px-4 py-10 text-center text-gray-600">
        Customer not found.
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button
        variant="outline"
        onClick={() => router.push('/')}
        className="mb-6 flex items-center gap-2"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Dashboard
      </Button>

      <Card className="shadow-sm border">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">{contact.profile_name}</CardTitle>
          <CardDescription>{contact.business_name || 'No business name'}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium flex items-center gap-2">
                <Phone className="h-4 w-4 text-gray-500" /> {contact.phone || 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Platform</p>
              <Badge
                className={
                  contact.platform === 'whatsapp'
                    ? 'bg-green-100 text-green-800 border-green-200'
                    : contact.platform === 'instagram'
                    ? 'bg-pink-100 text-pink-800 border-pink-200'
                    : 'bg-blue-100 text-blue-800 border-blue-200'
                }
              >
                {contact.platform}
              </Badge>
            </div>

            <div>
              <p className="text-sm text-gray-500">Response</p>
              <Badge
                className={
                  contact.response === 'interested'
                    ? 'bg-green-100 text-green-800 border-green-200'
                    : contact.response === 'follow_up'
                    ? 'bg-yellow-100 text-yellow-800 border-yellow-200'
                    : contact.response === 'not_interested'
                    ? 'bg-gray-100 text-gray-800 border-gray-200'
                    : 'bg-blue-100 text-blue-800 border-blue-200'
                }
              >
                {contact.response.replace(/_/g, ' ')}
              </Badge>
            </div>

            <div>
              <p className="text-sm text-gray-500">Contact Person</p>
              <p className="font-medium">{contact.contact_person}</p>
            </div>
          </div>

          {contact.notes && (
            <div className="mt-6">
              <p className="text-sm text-gray-500 mb-1">Notes</p>
              <p className="bg-gray-50 border rounded-md p-3 text-gray-700 whitespace-pre-line">
                {contact.notes}
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            {contact.phone && (
              <Button
                onClick={() => handleWhatsAppRedirect(contact.phone!)}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white"
              >
                <MessageCircle className="h-4 w-4" /> Message on WhatsApp
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
