"use client";

import { useState, ChangeEvent } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectTrigger, SelectValue, SelectGroup, SelectLabel, SelectItem } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const conversionRates: Record<string, Record<string, number>> = {
    length: {
        "Millimeters (mm)": 1,
        "Centimeters (cm)": 10,
        "Meters (m)": 1000,
        "Kilometers (km)": 1_000_000,
        "Inches (in)": 25.5,
        "Feet (ft)": 304.8,
        "Yards (yd)": 914.4,
        "Miles (mi)": 1_609_344,
    },
    weight: {
        "Grams (g)": 1,
        "Kilograms (kg)": 1000,
        "Ounces (oz)": 28.3495,
        "Pounds (lb)": 453.592,
    },
    volume: {
        "Milliliters (ml)": 1,
        "Liters (l)": 1000,
        "Fluid Ounces (fl oz)": 29.5735,
        "Cups (cup)": 240,
        "Pints (pt)": 473.176,
        "Quarts (qt)": 946.353,
        "Gallons (gal)": 3785.41,
    },
};

const unitTypes: Record<string, string[]> = {
    length: Object.keys(conversionRates.length),
    weight: Object.keys(conversionRates.weight),
    volume: Object.keys(conversionRates.volume),
};

export default function UnitConveretr() {
    const [inputValue, setInputValue] = useState<number | null>(null);
    const [inputUnit, setInputUnit] = useState<string | null>(null);
    const [outputUnit, setOutputUnit] = useState<string | null>(null);
    const [convertedValue, setConvertedValue] = useState<number | null>(null);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void =>{ 
        setInputValue(parseFloat(e.target.value));
    };

    const handleConvert = () => {
        if (!inputValue || !inputUnit || !outputUnit) {
            alert("Please fill all fields.");
            return;
        }

        let category: keyof typeof conversionRates | null = null;

        for (const key in unitTypes) {
            const categorykey = key as keyof typeof unitTypes;
            if (
                unitTypes[categorykey].includes(inputUnit!) &&
                unitTypes[categorykey].includes(outputUnit!)
            ) {
                category = categorykey as keyof typeof conversionRates;
                break;
            }
        }
        if (!category) {
            alert("Incompatible unit types selected.");
            return;
        }
        const base = inputValue * conversionRates[category][inputUnit];
        const result = base / conversionRates[category][outputUnit];
        setConvertedValue(result);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300">
            <div className="max-w-md w-full p-6 bg-white/90 rounded-2xl shadow-lg">
                <h1 className="text-2xl font-bold text-center mb-2">Unit Converter</h1>
                <p className="text-center text-gray-600 mb-6">
                    Convert between length, weight and volume units.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>From</Label>
                        <Select onValueChange={setInputUnit}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select unit" />
                            </SelectTrigger>

                            <SelectContent>
                                {Object.entries(unitTypes).map(([category, units]) => (
                                    <SelectGroup key={category}>
                                        <SelectLabel>{category.toUpperCase()}</SelectLabel>
                                        {units.map((unit) => (
                                            <SelectItem key={unit} value={unit}>
                                                {unit}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label>To</Label>
                        <Select onValueChange={setOutputUnit}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select unit" />
                            </SelectTrigger>

                            <SelectContent>
                                {Object.entries(unitTypes).map(([category, units]) => (
                                    <SelectGroup key={category}>
                                        <SelectLabel>{category.toUpperCase()}</SelectLabel>
                                        {units.map((unit) => (
                                            <SelectItem key={unit} value={unit}>
                                                {unit}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="col-span-2 space-y-2">
                        <Label>Value</Label>
                        <Input type="number" placeholder="Enter value"
                            value={inputValue ?? ""} onChange={handleInputChange}
                        />
                    </div>

                    <Button 
                        onClick={handleConvert}
                        className="col-span-2 bg-purple-600 hove:bg-purple-700 text-white rouned-full">
                        Convert
                    </Button>
                </div>

                <div className="text-center mt-6">
                    <div className="text-4xl font-bold text-gray-800">
                        {convertedValue !== null ? convertedValue.toFixed(2) : "0"}
                    </div>
                    <div className="text-gray-500">
                        {outputUnit || "Select a unit to convert"}
                    </div>
                </div>
            </div>
        </div>
    );
}