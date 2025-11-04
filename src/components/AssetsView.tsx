import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Search, Plus, Edit, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";

const assets = [
  { id: "LAP-001", serialNumber: "SN123456789", type: "Laptop", category: "Computer", floor: "Ground Floor", location: "Room 101", acquisitionMode: "Local", assignedTo: "John Doe", status: "Assigned" },
  { id: "LAP-002", serialNumber: "SN987654321", type: "Laptop", category: "Computer", floor: "First Floor", location: "Room 201", acquisitionMode: "Imported", assignedTo: "Sarah Smith", status: "Assigned" },
  { id: "MON-001", serialNumber: "SN456789123", type: "Monitor", category: "Computer", floor: "Ground Floor", location: "Room 105", acquisitionMode: "Local", assignedTo: "Mike Johnson", status: "Assigned" },
  { id: "DES-001", serialNumber: "SN789123456", type: "Desk", category: "Furniture", floor: "Second Floor", location: "Room 301", acquisitionMode: "Donation", assignedTo: "-", status: "Available" },
  { id: "CHR-001", serialNumber: "SN321654987", type: "Chair", category: "Furniture", floor: "Third Floor", location: "Room 401", acquisitionMode: "Local", assignedTo: "-", status: "Available" },
  { id: "PRJ-001", serialNumber: "SN654987321", type: "Projector", category: "Equipment", floor: "Fourth Floor", location: "Conference Room A", acquisitionMode: "Imported", assignedTo: "Emma Wilson", status: "Assigned" },
  { id: "TAB-001", serialNumber: "SN147258369", type: "Tablet", category: "Computer", floor: "Fifth Floor", location: "Lab 501", acquisitionMode: "Local", assignedTo: "-", status: "Available" },
  { id: "WHI-001", serialNumber: "SN963852741", type: "Whiteboard", category: "Equipment", floor: "Second Floor", location: "Room 205", acquisitionMode: "Donation", assignedTo: "David Brown", status: "Assigned" },
];

const floors = ["Ground Floor", "First Floor", "Second Floor", "Third Floor", "Fourth Floor", "Fifth Floor"];
const assetTypes = ["Laptop", "Desktop", "Monitor", "Tablet", "Phone", "Desk", "Chair", "Projector", "Whiteboard"];
const categories = ["Computer", "Furniture", "Equipment", "Vehicle", "Other"];
const acquisitionModes = ["Local", "Imported", "Donation"];

export function AssetsView() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterFloor, setFilterFloor] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [filterMode, setFilterMode] = useState("all");

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = 
      asset.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.serialNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.assignedTo.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFloor = filterFloor === "all" || asset.floor === filterFloor;
    const matchesType = filterType === "all" || asset.type === filterType;
    const matchesMode = filterMode === "all" || asset.acquisitionMode === filterMode;

    return matchesSearch && matchesFloor && matchesType && matchesMode;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Asset Management</h1>
          <p className="text-muted-foreground">Manage all college assets</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Asset
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Asset</DialogTitle>
              <DialogDescription>Register a new asset in the system</DialogDescription>
            </DialogHeader>
            <form className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="assetId">Asset ID *</Label>
                  <Input id="assetId" placeholder="LAP-001" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serialNumber">Serial Number *</Label>
                  <Input id="serialNumber" placeholder="SN123456789" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="floor">Floor *</Label>
                  <Select>
                    <SelectTrigger id="floor">
                      <SelectValue placeholder="Select floor" />
                    </SelectTrigger>
                    <SelectContent>
                      {floors.map(floor => (
                        <SelectItem key={floor} value={floor}>{floor}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Input id="location" placeholder="Room 101" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="assetType">Asset Type *</Label>
                  <Select>
                    <SelectTrigger id="assetType">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {assetTypes.map(type => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select>
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="acquisitionMode">Acquisition Mode *</Label>
                <Select>
                  <SelectTrigger id="acquisitionMode">
                    <SelectValue placeholder="Select acquisition mode" />
                  </SelectTrigger>
                  <SelectContent>
                    {acquisitionModes.map(mode => (
                      <SelectItem key={mode} value={mode}>{mode}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Additional details about the asset..." />
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="submit">Add Asset</Button>
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div>
              <CardTitle>Assets List</CardTitle>
              <CardDescription>View and manage all college assets</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search assets..." 
                className="pl-8" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Select value={filterFloor} onValueChange={setFilterFloor}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by floor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Floors</SelectItem>
                {floors.map(floor => (
                  <SelectItem key={floor} value={floor}>{floor}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {assetTypes.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterMode} onValueChange={setFilterMode}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by acquisition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Modes</SelectItem>
                {acquisitionModes.map(mode => (
                  <SelectItem key={mode} value={mode}>{mode}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset ID</TableHead>
                <TableHead>Serial Number</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Floor</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Acquisition Mode</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAssets.map((asset) => (
                <TableRow key={asset.id}>
                  <TableCell>{asset.id}</TableCell>
                  <TableCell>{asset.serialNumber}</TableCell>
                  <TableCell>{asset.type}</TableCell>
                  <TableCell>{asset.floor}</TableCell>
                  <TableCell>{asset.location}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{asset.acquisitionMode}</Badge>
                  </TableCell>
                  <TableCell>{asset.assignedTo}</TableCell>
                  <TableCell>
                    <Badge variant={asset.status === "Assigned" ? "default" : "secondary"}>
                      {asset.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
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
