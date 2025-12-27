"use client"

import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"

interface TimeSliderProps {
    value: number
    onValueChange: (value: number) => void
    min?: number
    max?: number
    step?: number
}

export function TimeSlider({ value, onValueChange, min = 1, max = 30, step = 1 }: TimeSliderProps) {
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <Label className="text-lg font-medium">Time Horizon</Label>
                <span className="text-2xl font-bold tabular-nums text-primary">{value} Years</span>
            </div>
            <Slider
                value={[value]}
                onValueChange={(vals) => onValueChange(vals[0])}
                min={min}
                max={max}
                step={step}
                className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
                <span>{min} Year</span>
                <span>{max} Years</span>
            </div>
        </div>
    )
}
