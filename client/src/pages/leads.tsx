import { useState } from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, MoreHorizontal, Filter, Mail, Phone } from "lucide-react";

// Mock Data
const mockLeads = [
  { id: "LD-001", name: "Sarah Jenkins", company: "TechCorp Inc", email: "sarah.j@techcorp.com", phone: "+1 (555) 123-4567", status: "New", score: 85, date: "2023-10-24" },
  { id: "LD-002", name: "Michael Chen", company: "Global Industries", email: "mchen@global.io", phone: "+1 (555) 987-6543", status: "Contacted", score: 62, date: "2023-10-23" },
  { id: "LD-003", name: "Amanda Ross", company: "Acme Corp", email: "aross@acme.com", phone: "+1 (555) 456-7890", status: "Qualified", score: 92, date: "2023-10-22" },
  { id: "LD-004", name: "David Kim", company: "Stark Ltd", email: "dkim@stark.co", phone: "+1 (555) 234-5678", status: "Lost", score: 15, date: "2023-10-20" },
  { id: "LD-005", name: "Jessica Taylor", company: "Wayne Enterprises", email: "jtaylor@wayne.com", phone: "+1 (555) 345-6789", status: "Qualified", score: 88, date: "2023-10-19" },
  { id: "LD-006", name: "Robert Wilson", company: "CyberDyne", email: "rwilson@cyberdyne.net", phone: "+1 (555) 876-5432", status: "Contacted", score: 45, date: "2023-10-18" },
  { id: "LD-007", name: "Emily White", company: "Umbrella Corp", email: "ewhite@umbrella.co", phone: "+1 (555) 765-4321", status: "New", score: 70, date: "2023-10-18" },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "New": return <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400">New</Badge>;
    case "Contacted": return <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400">Contacted</Badge>;
    case "Qualified": return <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400">Qualified</Badge>;
    case "Lost": return <Badge variant="secondary" className="bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400">Lost</Badge>;
    default: return <Badge variant="outline">{status}</Badge>;
  }
};

export default function Leads() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredLeads = mockLeads.filter(lead => 
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    lead.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>Leads</h1>
          <p className="text-muted-foreground mt-1">Manage and track your prospective customers.</p>
        </div>
        <Button className="font-semibold shadow-md">
          <Plus className="w-4 h-4 mr-2" />
          Add Lead
        </Button>
      </div>

      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="p-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search leads..." 
              className="pl-9 bg-muted/50 border-transparent focus-visible:bg-background"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </div>
        
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead className="w-[250px] font-semibold">Lead Name</TableHead>
                <TableHead className="font-semibold">Company</TableHead>
                <TableHead className="font-semibold">Contact</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold">Score</TableHead>
                <TableHead className="font-semibold">Added</TableHead>
                <TableHead className="text-right"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.map((lead) => (
                <TableRow key={lead.id} className="hover:bg-muted/30 transition-colors group">
                  <TableCell className="font-medium">
                    <div className="flex flex-col">
                      <span className="text-foreground">{lead.name}</span>
                      <span className="text-xs text-muted-foreground font-normal">{lead.id}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                        {lead.company.charAt(0)}
                      </div>
                      {lead.company}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Button variant="ghost" size="icon" className="w-7 h-7 text-muted-foreground hover:text-primary hover:bg-primary/10" title={lead.email}>
                        <Mail className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-7 h-7 text-muted-foreground hover:text-primary hover:bg-primary/10" title={lead.phone}>
                        <Phone className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(lead.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-muted rounded-full h-1.5 max-w-[60px]">
                        <div 
                          className={`h-1.5 rounded-full ${lead.score > 80 ? 'bg-emerald-500' : lead.score > 50 ? 'bg-yellow-500' : 'bg-destructive'}`} 
                          style={{ width: `${lead.score}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium">{lead.score}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{new Date(lead.date).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit Lead</DropdownMenuItem>
                        <DropdownMenuItem>Convert to Customer</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive focus:text-destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {filteredLeads.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                    No leads found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        
        <div className="p-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
          <div>Showing {filteredLeads.length} of {mockLeads.length} leads</div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm" disabled>Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}