import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

const wristSizes = ["Small (6-7 inches)", "Medium (7-8 inches)", "Large (8-9 inches)", "X-Large (9-10 inches)"];
const colors = [
  { name: "Classic Brown", value: "brown", color: "#8B4513" },
  { name: "Black", value: "black", color: "#000000" },
  { name: "Cognac", value: "cognac", color: "#A0522D" },
  { name: "Navy Blue", value: "navy", color: "#001F3F" },
];

export default function CustomizationOptions() {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Customize Your Belt</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="wrist-size">Wrist Size</Label>
          <Select value={selectedSize} onValueChange={setSelectedSize}>
            <SelectTrigger id="wrist-size" data-testid="select-wrist-size">
              <SelectValue placeholder="Select your wrist size" />
            </SelectTrigger>
            <SelectContent>
              {wristSizes.map((size, index) => (
                <SelectItem key={index} value={size} data-testid={`option-size-${index}`}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Color</Label>
          <div className="grid grid-cols-4 gap-3">
            {colors.map((color) => (
              <button
                key={color.value}
                onClick={() => setSelectedColor(color.value)}
                className={`flex flex-col items-center gap-2 p-3 rounded-md border-2 hover-elevate active-elevate-2 ${
                  selectedColor === color.value ? "border-primary" : "border-border"
                }`}
                data-testid={`button-color-${color.value}`}
              >
                <div
                  className="w-10 h-10 rounded-full border"
                  style={{ backgroundColor: color.color }}
                />
                <span className="text-xs text-center">{color.name}</span>
              </button>
            ))}
          </div>
        </div>

        {selectedSize && selectedColor && (
          <div className="p-4 bg-muted rounded-md" data-testid="text-customization-summary">
            <p className="text-sm">
              <span className="font-semibold">Selected:</span> {selectedSize},{" "}
              {colors.find((c) => c.value === selectedColor)?.name}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
