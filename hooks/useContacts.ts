// src/hooks/useContacts.ts
'use client'
import { useEffect, useState } from 'react'
import { supabase, type Contact } from '@/lib/supabaseClient'

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)

  async function fetchContacts() {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      setContacts(data || [])
    } catch (error) {
      console.error('Error fetching contacts:', error)
    } finally {
      setLoading(false)
    }
  }

  async function updateContact(id: string, values: Partial<Contact>) {
    const { error } = await supabase.from('contacts').update(values).eq('id', id)
    if (error) throw error
    await fetchContacts()
  }

  async function deleteContact(id: string) {
    const { error } = await supabase.from('contacts').delete().eq('id', id)
    if (error) throw error
    await fetchContacts()
  }

  useEffect(() => {
    fetchContacts()
  }, [])

  return { contacts, loading, fetchContacts, updateContact, deleteContact }
}
