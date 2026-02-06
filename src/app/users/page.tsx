import { userList } from '@/lib/data';
import { UserTableClient } from '@/components/dashboard/user-table-client';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export default function UsersPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Users</CardTitle>
                <CardDescription>
                    Manage your users and view their sales performance.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <UserTableClient data={userList} />
            </CardContent>
        </Card>
    );
}
