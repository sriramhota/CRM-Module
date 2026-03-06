import { useState } from "react";
import { 
  Card, 
  CardContent, 
  CardFooter, 
  CardHeader 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Plus, MapPin, Globe, Phone, Mail, MoreVertical } from "lucide-react";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

// Mock Data
const mockCustomers = [
  { id: "CUST-101", name: "Global Industries", contact: "Michael Chen", email: "mchen@global.io", phone: "+1 (555) 987-6543", location: "New York, USA", website: "global.io", status: "Active", mrr: "$4,500", tags: ["Enterprise", "Tech"] },
  { id: "CUST-102", name: "Acme Corp", contact: "Amanda Ross", email: "aross@acme.com", phone: "+1 (555) 456-7890", location: "London, UK", website: "acme.com", status: "Active", mrr: "$2,200", tags: ["Mid-Market", "Retail"] },
  { id: "CUST-103", name: "Stark Ltd", contact: "David Kim", email: "dkim@stark.co", phone: "+1 (555) 234-5678", location: "San Francisco, USA", website: "stark.co", status: "At Risk", mrr: "$8,500", tags: ["Enterprise", "Manufacturing"] },
  { id: "CUST-104", name: "Wayne Enterprises", contact: "Jessica Taylor", email: "jtaylor@wayne.com", phone: "+1 (555) 345-6789", location: "Chicago, USA", website: "wayne.com", status: "Active", mrr: "$12,000", tags: ["Enterprise", "Finance"] },
  { id: "CUST-105", name: "CyberDyne", contact: "Robert Wilson", email: "rwilson@cyberdyne.net", phone: "+1 (555) 876-5432", location: "Austin, USA", website: "cyberdyne.net", status: "Churned", mrr: "$0", tags: ["SMB", "Tech"] },
  { id: "CUST-106", name: "Umbrella Corp", contact: "Emily White", email: "ewhite@umbrella.co", phone: "+1 (555) 765-4321", location: "Seattle, USA", website: "umbrella.co", status: "Active", mrr: "$3,100", tags: ["Mid-Market", "Healthcare"] },
];

export default function Customers() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredCustomers = mockCustomers.filter(customer => 
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    customer.contact.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>Customers</h1>
          <p className="text-muted-foreground mt-1">View and manage your active customer accounts.</p>
        </div>
        <Button className="font-semibold shadow-md">
          <Plus className="w-4 h-4 mr-2" />
          Add Customer
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-2">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search customers by name or contact..." 
            className="pl-9 bg-card border-border shadow-sm focus-visible:ring-primary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
        {filteredCustomers.map((customer) => (
          <Card key={customer.id} className="border-none shadow-sm hover:shadow-md transition-all duration-200 group">
            <CardHeader className="p-5 pb-0 flex flex-row items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12 rounded-lg border-2 border-background shadow-sm">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold rounded-lg text-lg">
                    {customer.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-heading font-bold text-lg leading-tight group-hover:text-primary transition-colors cursor-pointer">{customer.name}</h3>
                  <p className="text-sm text-muted-foreground">{customer.id}</p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 text-muted-foreground">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>View Dashboard</DropdownMenuItem>
                  <DropdownMenuItem>Edit Details</DropdownMenuItem>
                  <DropdownMenuItem>Manage Subscriptions</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            
            <CardContent className="p-5 pt-4 space-y-4">
              <div className="flex flex-wrap gap-2">
                {customer.status === 'Active' && <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20">Active</Badge>}
                {customer.status === 'At Risk' && <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20">At Risk</Badge>}
                {customer.status === 'Churned' && <Badge variant="secondary" className="bg-destructive/10 text-destructive hover:bg-destructive/20">Churned</Badge>}
                
                {customer.tags.map(tag => (
                  <Badge key={tag} variant="outline" className="text-muted-foreground bg-muted/30">{tag}</Badge>
                ))}
              </div>
              
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Globe className="w-4 h-4 text-primary/70" />
                  <span className="truncate">{customer.website}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary/70" />
                  <span className="truncate">{customer.location}</span>
                </div>
                
                <div className="pt-2 mt-2 border-t border-border/50">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Primary Contact</span>
                  </div>
                  <div className="font-medium">{customer.contact}</div>
                  <div className="flex gap-3 mt-1.5">
                    <a href={`mailto:${customer.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                      <Mail className="w-4 h-4" />
                    </a>
                    <a href={`tel:${customer.phone}`} className="text-muted-foreground hover:text-primary transition-colors">
                      <Phone className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
            
            <CardFooter className="p-5 pt-0 bg-muted/10 border-t border-border/30 rounded-b-xl flex justify-between items-center mt-auto">
              <span className="text-sm font-medium text-muted-foreground">Monthly Revenue</span>
              <span className="font-heading font-bold text-lg">{customer.mrr}</span>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {filteredCustomers.length === 0 && (
        <div className="text-center py-12 bg-card rounded-xl border border-dashed border-border">
          <h3 className="text-lg font-medium">No customers found</h3>
          <p className="text-muted-foreground mt-1">Try adjusting your search query.</p>
        </div>
      )}
    </div>
  );
}