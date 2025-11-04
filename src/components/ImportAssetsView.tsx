import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Upload, Download, FileSpreadsheet } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

export function ImportAssetsView() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Import Assets</h1>
        <p className="text-muted-foreground">Bulk import assets using CSV or Excel files</p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Download Template</CardTitle>
          <CardDescription>Start by downloading our template file</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Download the template file and fill in your asset information. Make sure to follow the column format exactly.
          </p>
          <div className="flex gap-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download CSV Template
            </Button>
            <Button variant="outline">
              <FileSpreadsheet className="mr-2 h-4 w-4" />
              Download Excel Template
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Upload File</CardTitle>
          <CardDescription>Import your assets from CSV or Excel file</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed rounded-lg p-12 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="mb-2">Drag and drop your file here, or click to browse</p>
            <p className="text-sm text-muted-foreground">Supported formats: CSV, XLS, XLSX (Max 10MB)</p>
            <input type="file" className="hidden" accept=".csv,.xls,.xlsx" />
          </div>

          <Alert>
            <AlertDescription>
              <strong>Template Requirements:</strong>
              <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
                <li>Asset ID (required, unique)</li>
                <li>Asset Name (required)</li>
                <li>Type (required)</li>
                <li>Manufacturer, Model, Serial Number</li>
                <li>Purchase Date, Purchase Price</li>
                <li>Location</li>
              </ul>
            </AlertDescription>
          </Alert>

          <div className="flex gap-4">
            <Button>Start Import</Button>
            <Button variant="outline">Cancel</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Recent Imports</CardTitle>
          <CardDescription>History of previous bulk imports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { file: "assets_batch_1.csv", date: "2024-11-01", items: 45, status: "Success" },
              { file: "q4_equipment.xlsx", date: "2024-10-28", items: 32, status: "Success" },
              { file: "new_laptops.csv", date: "2024-10-15", items: 18, status: "Failed" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between border-b pb-3 last:border-0">
                <div>
                  <p className="text-sm">{item.file}</p>
                  <p className="text-xs text-muted-foreground">{item.items} items • {item.date}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded ${item.status === 'Success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
