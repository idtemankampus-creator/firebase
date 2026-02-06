import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const salesData = [
  { id: "user-avatar-1", name: "Olivia Martin", email: "olivia.martin@email.com", amount: "+$1,999.00" },
  { id: "user-avatar-2", name: "Jackson Lee", email: "jackson.lee@email.com", amount: "+$39.00" },
  { id: "user-avatar-3", name: "Isabella Nguyen", email: "isabella.nguyen@email.com", amount: "+$299.00" },
  { id: "user-avatar-4", name: "William Kim", email: "will@email.com", amount: "+$99.00" },
  { id: "user-avatar-5", name: "Sofia Davis", email: "sofia.davis@email.com", amount: "+$39.00" },
]

export function RecentSales() {
  return (
    <div className="space-y-8">
      {salesData.map(sale => {
        const userAvatar = PlaceHolderImages.find(image => image.id === sale.id);
        return (
          <div className="flex items-center" key={sale.id}>
            {userAvatar && (
               <Avatar className="h-9 w-9">
                  <AvatarImage src={userAvatar.imageUrl} alt="Avatar" data-ai-hint={userAvatar.imageHint} />
                  <AvatarFallback>{sale.name.charAt(0)}</AvatarFallback>
              </Avatar>
            )}
            <div className="ml-4 space-y-1">
              <p className="text-sm font-medium leading-none">{sale.name}</p>
              <p className="text-sm text-muted-foreground">
                {sale.email}
              </p>
            </div>
            <div className="ml-auto font-medium">{sale.amount}</div>
          </div>
        )
      })}
    </div>
  )
}
