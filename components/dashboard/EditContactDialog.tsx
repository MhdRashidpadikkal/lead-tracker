// src/components/dashboard/EditContactDialog.tsx
'use client'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { type Contact } from '@/lib/supabaseClient'

const PLATFORMS = ['whatsapp', 'facebook', 'instagram'] as const
const RESPONSES = ['no_response', 'interested', 'not_interested', 'follow_up'] as const

interface EditContactDialogProps {
  open: boolean
  onOpenChange: (v: boolean) => void
  contact: Contact | null
  editForm: Partial<Contact>
  setEditForm: (v: Partial<Contact>) => void
  onSave: () => void
}

export default function EditContactDialog({
  open,
  onOpenChange,
  contact,
  editForm,
  setEditForm,
  onSave
}: EditContactDialogProps) {
  if (!contact) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Contact</DialogTitle>
          <DialogDescription>Update this contact’s information</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div>
            <Label>Profile Name</Label>
            <Input
              value={editForm.profile_name || ''}
              onChange={(e) => setEditForm({ ...editForm, profile_name: e.target.value })}
            />
          </div>

          <div>
            <Label>Platform</Label>
            <Select
              value={editForm.platform}
              onValueChange={(value) => setEditForm({ ...editForm, platform: value as any })}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {PLATFORMS.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Response</Label>
            <Select
              value={editForm.response}
              onValueChange={(value) => setEditForm({ ...editForm, response: value as any })}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {RESPONSES.map((r) => (
                  <SelectItem key={r} value={r}>
                    {r.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Phone</Label>
            <Input
              value={editForm.phone || ''}
              onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
            />
          </div>

          <div>
            <Label>Notes</Label>
            <textarea
              className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={editForm.notes || ''}
              onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={onSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
