"use client";
import { type Contact } from "@/lib/supabaseClient";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Eye  } from "lucide-react";

export default function ContactsTable({
  contacts,
  onEdit,
  onDelete,
}: {
  contacts: Contact[];
  onEdit: (c: Contact) => void;
  onDelete: (c: Contact) => void;
}) {
  // 🟢 Get badge color by platform
  function getPlatformBadgeColor(platform: string) {
    switch (platform) {
      case "whatsapp":
        return "bg-green-100 text-green-800 border-green-200";
      case "instagram":
        return "bg-pink-100 text-pink-800 border-pink-200";
      case "facebook":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  }

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-sm border">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b bg-gray-50 text-left">
            <th className="p-3 font-semibold text-sm text-gray-600">
              Platform
            </th>
            <th className="p-3 font-semibold text-sm text-gray-600">
              Profile Name
            </th>
            <th className="p-3 font-semibold text-sm text-gray-600">Phone</th>
            <th className="p-3 font-semibold text-sm text-gray-600">
              Response
            </th>
            <th className="p-3 font-semibold text-sm text-gray-600">Actions</th>
          </tr>
        </thead>

        <tbody>
          {contacts.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                className="text-center p-8 text-gray-500 bg-white"
              >
                No contacts found
              </td>
            </tr>
          ) : (
            contacts.map((c) => (
              <tr
                key={c.id}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="p-3">
                  <Badge
                    className={`capitalize border ${getPlatformBadgeColor(
                      c.platform
                    )}`}
                  >
                    {c.platform}
                  </Badge>
                </td>
                <td className="p-3">{c.profile_name || "N/A"}</td>
                <td className="p-3">{c.phone || "N/A"}</td>
                <td className="p-3 capitalize text-gray-700">
                  {c.response.replace(/_/g, " ")}
                </td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => window.open(`/customer/${c.id}`, "_blank")}
                      title="View Customer"
                    >
                      <Eye className="h-4 w-4 text-blue-600" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(c)}
                      title="Edit Contact"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(c)}
                      title="Delete Contact"
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
