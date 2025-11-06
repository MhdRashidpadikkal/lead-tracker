'use client'

import { useState, useMemo } from 'react'
import { type Contact } from '@/lib/supabaseClient'
import { useContacts } from '@/hooks/useContacts'

import DashboardSummary from '@/components/dashboard/DashboardSummary'
import DashboardFilters from '@/components/dashboard/DashboardFilters'
import ContactsTable from '@/components/dashboard/ContactsTable'
import EditContactDialog from '@/components/dashboard/EditContactDialog'
import DeleteContactDialog from '@/components/dashboard/DeleteContactDialog'
import Pagination from '@/components/dashboard/Pagination'

export default function DashboardPage() {
  // 🔹 Supabase hook
  const { contacts, loading, updateContact, deleteContact } = useContacts()

  // 🔹 Local UI states
  const [searchQuery, setSearchQuery] = useState('')
  const [platformFilter, setPlatformFilter] = useState('all')
  const [responseFilter, setResponseFilter] = useState('all')

  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const [editForm, setEditForm] = useState<Partial<Contact>>({})

  // 🔹 Filtering
  const filteredContacts = useMemo(() => {
    let filtered = [...contacts]
    const q = searchQuery.toLowerCase()

    if (q) {
      filtered = filtered.filter(
        (c) =>
          c.profile_name?.toLowerCase().includes(q) ||
          c.phone?.toLowerCase().includes(q) ||
          c.business_name?.toLowerCase().includes(q)
      )
    }
    if (platformFilter !== 'all') filtered = filtered.filter((c) => c.platform === platformFilter)
    if (responseFilter !== 'all') filtered = filtered.filter((c) => c.response === responseFilter)

    return filtered
  }, [contacts, searchQuery, platformFilter, responseFilter])

  // 🔹 Pagination
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10
  const totalPages = Math.ceil(filteredContacts.length / pageSize)

  const paginatedContacts = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    const end = start + pageSize
    return filteredContacts.slice(start, end)
  }, [filteredContacts, currentPage])

  // 🔹 Summary stats
  const totalContacts = contacts.length
  const interestedLeads = contacts.filter((c) => c.response === 'interested').length
  const followUps = contacts.filter((c) => c.response === 'follow_up').length

  // 🔹 CSV Export
  function exportToCSV() {
    const headers = [
      'Platform',
      'Profile Name',
      'Phone',
      'Business Name',
      'Contact Person',
      'Response',
      'Notes',
      'Created At'
    ]
    const rows = filteredContacts.map((c) => [
      c.platform,
      c.profile_name || '',
      c.phone || '',
      c.business_name || '',
      c.contact_person,
      c.response,
      c.notes || '',
      new Date(c.created_at).toLocaleString()
    ])
    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(','))
    ].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `contacts-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  // 🔹 Edit & Delete handlers
  function openEdit(contact: Contact) {
    setSelectedContact(contact)
    setEditForm(contact)
    setEditDialogOpen(true)
  }

  async function handleSaveEdit() {
    if (!selectedContact) return
    await updateContact(selectedContact.id, editForm)
    setEditDialogOpen(false)
    setSelectedContact(null)
    setEditForm({})
  }

  function openDelete(contact: Contact) {
    setSelectedContact(contact)
    setDeleteDialogOpen(true)
  }

  async function handleConfirmDelete() {
    if (!selectedContact) return
    await deleteContact(selectedContact.id)
    setDeleteDialogOpen(false)
    setSelectedContact(null)
  }

  // 🔹 Loading state
  if (loading)
    return (
      <div className="container mx-auto px-4 py-10 text-center text-gray-600">
        Loading contacts...
      </div>
    )

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-600">Track and manage your outreach contacts</p>
      </div>

      {/* ✅ Summary */}
      <DashboardSummary
        totalContacts={totalContacts}
        interestedLeads={interestedLeads}
        followUps={followUps}
      />

      {/* ✅ Filters */}
      <DashboardFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        platformFilter={platformFilter}
        setPlatformFilter={setPlatformFilter}
        responseFilter={responseFilter}
        setResponseFilter={setResponseFilter}
        exportToCSV={exportToCSV}
      />

      {/* ✅ Table */}
      <ContactsTable
        contacts={paginatedContacts}
        onEdit={openEdit}
        onDelete={openDelete}
      />

      {/* ✅ Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {/* ✅ Edit Dialog */}
      <EditContactDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        contact={selectedContact}
        editForm={editForm}
        setEditForm={setEditForm}
        onSave={handleSaveEdit}
      />

      {/* ✅ Delete Dialog */}
      <DeleteContactDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
