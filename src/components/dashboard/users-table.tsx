import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { users } from '@/lib/data';

export function UsersTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead>Role</TableHead>
          <TableHead className="hidden md:table-cell">Wallet Address</TableHead>
          <TableHead className="hidden md:table-cell">Joined</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={user.avatarUrl} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-medium">{user.name}</span>
              </div>
            </TableCell>
            <TableCell>
              <Badge variant={user.role === 'Landlord' ? 'default' : 'secondary'}>{user.role}</Badge>
            </TableCell>
            <TableCell className="hidden md:table-cell font-mono text-xs">{user.walletAddress}</TableCell>
            <TableCell className="hidden md:table-cell">{user.joinedDate}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
