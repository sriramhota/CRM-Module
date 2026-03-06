import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, MoreHorizontal, Calendar, Building2, User } from "lucide-react";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

// KanBan Board implementation for Opportunities

const mockStages = [
  { id: "discovery", title: "Discovery", color: "bg-blue-500" },
  { id: "proposal", title: "Proposal", color: "bg-purple-500" },
  { id: "negotiation", title: "Negotiation", color: "bg-orange-500" },
  { id: "won", title: "Closed Won", color: "bg-emerald-500" },
];

const mockOpportunities = [
  { id: "OPP-01", title: "Enterprise License Expansion", company: "Global Industries", value: "$45,000", stage: "negotiation", closeDate: "Oct 30, 2023", contact: "Michael Chen", probability: 85 },
  { id: "OPP-02", title: "API Integration Project", company: "TechCorp Inc", value: "$12,500", stage: "discovery", closeDate: "Nov 15, 2023", contact: "Sarah Jenkins", probability: 30 },
  { id: "OPP-03", title: "Q4 Software Renewal", company: "Acme Corp", value: "$28,000", stage: "proposal", closeDate: "Nov 05, 2023", contact: "Amanda Ross", probability: 60 },
  { id: "OPP-04", title: "Consulting Package", company: "Stark Ltd", value: "$8,000", stage: "discovery", closeDate: "Dec 01, 2023", contact: "David Kim", probability: 20 },
  { id: "OPP-05", title: "Security Audit Bundle", company: "Wayne Enterprises", value: "$18,500", stage: "negotiation", closeDate: "Oct 28, 2023", contact: "Jessica Taylor", probability: 90 },
  { id: "OPP-06", title: "Cloud Migration", company: "Umbrella Corp", value: "$55,000", stage: "proposal", closeDate: "Nov 20, 2023", contact: "Emily White", probability: 50 },
  { id: "OPP-07", title: "Standard License (100 seats)", company: "CyberDyne", value: "$15,000", stage: "won", closeDate: "Oct 15, 2023", contact: "Robert Wilson", probability: 100 },
];

export default function Opportunities() {
  return (
    <div className="flex flex-col gap-6 h-[calc(100vh-8rem)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>Pipeline</h1>
          <p className="text-muted-foreground mt-1">Manage deals across different stages of your sales cycle.</p>
        </div>
        <Button className="font-semibold shadow-md">
          <Plus className="w-4 h-4 mr-2" />
          New Deal
        </Button>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
        {mockStages.map(stage => {
          const stageOpps = mockOpportunities.filter(opp => opp.stage === stage.id);
          const totalValue = stageOpps.reduce((sum, opp) => {
            return sum + parseInt(opp.value.replace(/[^0-9]/g, ''), 10);
          }, 0);
          
          return (
            <div key={stage.id} className="flex-shrink-0 w-[320px] flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                  <h3 className="font-heading font-semibold">{stage.title}</h3>
                  <Badge variant="secondary" className="ml-1 px-1.5 min-w-[24px] justify-center bg-muted/60">{stageOpps.length}</Badge>
                </div>
                <span className="text-sm font-medium text-muted-foreground">${totalValue.toLocaleString()}</span>
              </div>
              
              <div className="flex-1 flex flex-col gap-3 min-h-[200px] rounded-xl bg-muted/30 p-2 border border-border/50">
                {stageOpps.map(opp => (
                  <Card key={opp.id} className="cursor-grab active:cursor-grabbing border-border/60 shadow-sm hover:shadow-md hover:border-primary/30 transition-all">
                    <CardHeader className="p-4 pb-2 flex flex-row items-start justify-between space-y-0">
                      <div>
                        <CardTitle className="text-sm font-semibold leading-tight line-clamp-2" title={opp.title}>
                          {opp.title}
                        </CardTitle>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1.5">
                          <Building2 className="w-3 h-3" />
                          <span className="truncate max-w-[150px]">{opp.company}</span>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2 -mt-1 text-muted-foreground">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit Deal</DropdownMenuItem>
                          <DropdownMenuItem>Move Stage</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </CardHeader>
                    <CardContent className="p-4 pt-2">
                      <div className="font-heading font-bold text-lg mb-3">{opp.value}</div>
                      
                      <div className="flex flex-col gap-2 text-xs">
                        <div className="flex items-center justify-between text-muted-foreground">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{opp.closeDate}</span>
                          </div>
                          <Badge variant="outline" className={`
                            px-1.5 py-0 text-[10px] font-medium border-0
                            ${opp.probability >= 80 ? 'bg-emerald-500/10 text-emerald-600' : 
                              opp.probability >= 50 ? 'bg-yellow-500/10 text-yellow-600' : 
                              'bg-muted text-muted-foreground'}
                          `}>
                            {opp.probability}%
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-1.5 text-muted-foreground border-t border-border/40 pt-2 mt-1">
                          <User className="w-3.5 h-3.5" />
                          <span className="truncate">{opp.contact}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                <Button variant="ghost" className="w-full mt-2 text-muted-foreground hover:bg-background/50 hover:text-primary border border-dashed border-transparent hover:border-border transition-colors">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Card
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}