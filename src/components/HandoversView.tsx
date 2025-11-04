import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Search, Plus, Eye } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";

const handovers = [
  { id: "HO-001", assetId: "LAP-001", assetType: "Laptop", serialNumber: "SN123456789", fromUser: "Inventory", toUser: "John Doe", date: "2024-11-01", status: "Completed" },
  { id: "HO-002", assetId: "LAP-002", assetType: "Laptop", serialNumber: "SN987654321", fromUser: "Sarah Smith", toUser: "Mike Johnson", date: "2024-10-28", status: "Completed" },
  { id: "HO-003", assetId: "MON-001", assetType: "Monitor", serialNumber: "SN456789123", fromUser: "Emma Wilson", toUser: "Inventory", date: "2024-10-25", status: "Pending" },
  { id: "HO-004", assetId: "TAB-001", assetType: "Tablet", serialNumber: "SN147258369", fromUser: "Inventory", toUser: "David Brown", date: "2024-10-20", status: "Completed" },
  { id: "HO-005", assetId: "DES-001", assetType: "Desk", serialNumber: "SN789123456", fromUser: "Lisa Anderson", toUser: "Tom Harris", date: "2024-10-18", status: "Completed" },
  { id: "HO-006", assetId: "PRJ-001", assetType: "Projector", serialNumber: "SN654987321", fromUser: "Inventory", toUser: "Rachel Green", date: "2024-10-15", status: "Completed" },
  { id: "HO-007", assetId: "CHR-001", assetType: "Chair", serialNumber: "SN321654987", fromUser: "Mike Johnson", toUser: "Inventory", date: "2024-10-12", status: "In Progress" },
];

const assetTypes = ["Laptop", "Desktop", "Monitor", "Tablet", "Desk", "Chair", "Projector", "Whiteboard"];
const users = ["John Doe", "Sarah Smith", "Mike Johnson", "Emma Wilson", "David Brown", "Lisa Anderson", "Tom Harris", "Rachel Green"];

export function HandoversView() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredHandovers = handovers.filter(handover => 
    handover.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    handover.assetId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    handover.serialNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    handover.toUser.toLowerCase().includes(searchQuery.toLowerCase()) ||
    handover.fromUser.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Handover Management</h1>
          <p className="text-muted-foreground">Manage asset handovers and transfers</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Handover
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Handover</DialogTitle>
              <DialogDescription>Assign or transfer an asset to a user</DialogDescription>
            </DialogHeader>
            <form className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="assetType">Asset Type *</Label>
                  <Select>
                    <SelectTrigger id="assetType">
                      <SelectValue placeholder="Select asset type" />
                    </SelectTrigger>
                    <SelectContent>
                      {assetTypes.map(type => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serialNumber">Serial Number *</Label>
                  <Select>
                    <SelectTrigger id="serialNumber">
                      <SelectValue placeholder="Select serial number" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SN123456789">SN123456789 - LAP-001</SelectItem>
                      <SelectItem value="SN987654321">SN987654321 - LAP-002</SelectItem>
                      <SelectItem value="SN456789123">SN456789123 - MON-001</SelectItem>
                      <SelectItem value="SN147258369">SN147258369 - TAB-001</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="employeeUsername">Employee Username *</Label>
                <Select>
                  <SelectTrigger id="employeeUsername">
                    <SelectValue placeholder="Search and select user" />
                  </SelectTrigger>
                  <SelectContent>
                    {users.map(user => (
                      <SelectItem key={user} value={user.toLowerCase().replace(" ", "")}>{user}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="handoverDate">Handover Date *</Label>
                <Input id="handoverDate" type="date" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Handover Location</Label>
                <Input id="location" placeholder="Office A, Floor 3" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="condition">Asset Condition</Label>
                <Select>
                  <SelectTrigger id="condition">
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excellent">Excellent</SelectItem>
                    <SelectItem value="good">Good</SelectItem>
                    <SelectItem value="fair">Fair</SelectItem>
                    <SelectItem value="poor">Poor</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" placeholder="Additional notes or comments..." />
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="submit">Create Handover</Button>
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Handover Records</CardTitle>
              <CardDescription>Complete list of all asset handovers</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search handovers..." 
                className="pl-8" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Handover ID</TableHead>
                <TableHead>Asset ID</TableHead>
                <TableHead>Asset Type</TableHead>
                <TableHead>Serial Number</TableHead>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredHandovers.map((handover) => (
                <TableRow key={handover.id}>
                  <TableCell>{handover.id}</TableCell>
                  <TableCell>{handover.assetId}</TableCell>
                  <TableCell>{handover.assetType}</TableCell>
                  <TableCell>{handover.serialNumber}</TableCell>
                  <TableCell>{handover.fromUser}</TableCell>
                  <TableCell>{handover.toUser}</TableCell>
                  <TableCell>{handover.date}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={
                        handover.status === "Completed" ? "default" : 
                        handover.status === "Pending" ? "secondary" : 
                        "outline"
                      }
                    >
                      {handover.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
