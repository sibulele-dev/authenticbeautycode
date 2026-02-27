// components/admin/UserTable.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { userService } from "@/lib/user.service";
import { Trash2, ShieldCheck, ShieldOff } from "lucide-react"; // Icons for admin status

interface User {
  id: string;
  name: string;
  email: string;
  is_admin: boolean;
  created_at: string;
}

interface UserTableProps {
  users: User[];
}

export default function UserTable({ users: initialUsers = [] }: UserTableProps) {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const router = useRouter();

  const handleDelete = async (userId: string) => {
    if (window.confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      try {
        await userService.deleteUser(userId);
        setUsers(users.filter((u) => u.id !== userId));
        toast.success("User deleted successfully!");
        router.refresh();
      } catch (error) {
        console.error("Failed to delete user:", error);
        toast.error("Failed to delete user.");
      }
    }
  };

  const handleToggleAdminStatus = async (userId: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    if (
      window.confirm(
        `Are you sure you want to ${newStatus ? "grant" : "revoke"} admin privileges for this user?`
      )
    ) {
      try {
        // Assuming your backend has an endpoint for updating user roles/admin status
        await userService.updateUser(userId, { is_admin: newStatus });
        setUsers(
          users.map((user) =>
            user.id === userId ? { ...user, is_admin: newStatus } : user
          )
        );
        toast.success(
          `User admin status updated to ${newStatus ? "admin" : "regular user"}.`
        );
        router.refresh();
      } catch (error) {
        console.error("Failed to update admin status:", error);
        toast.error("Failed to update admin status.");
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Admin</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{user.id}</TableCell>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>
                {user.is_admin ? (
                  <span className="text-green-600">Yes</span>
                ) : (
                  <span className="text-red-600">No</span>
                )}
              </TableCell>
              <TableCell>{new Date(user.created_at).toLocaleDateString()}</TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleToggleAdminStatus(user.id, user.is_admin)}
                    title={user.is_admin ? "Revoke Admin" : "Grant Admin"}
                  >
                    {user.is_admin ? (
                      <ShieldOff className="h-4 w-4 text-red-500" />
                    ) : (
                      <ShieldCheck className="h-4 w-4 text-green-500" />
                    )}
                  </Button>
                  <Button variant="destructive" size="icon" onClick={() => handleDelete(user.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {users.length === 0 && (
        <p className="text-center text-muted-foreground mt-4">No users found.</p>
      )}
    </div>
  );
}
