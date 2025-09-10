"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface StyleOption {
  value: string
  label: string
  description: string
  hex?: string
}

interface StyleSelectorProps {
  title: string
  options: StyleOption[]
  selected: string
  onSelect: (value: string) => void
  multiSelect?: boolean
  selectedMultiple?: string[]
  onSelectMultiple?: (values: string[]) => void
}

export function StyleSelector({
  title,
  options,
  selected,
  onSelect,
  multiSelect = false,
  selectedMultiple = [],
  onSelectMultiple,
}: StyleSelectorProps) {
  const handleSelect = (value: string) => {
    if (multiSelect && onSelectMultiple) {
      const newSelection = selectedMultiple.includes(value)
        ? selectedMultiple.filter((v) => v !== value)
        : [...selectedMultiple, value]
      onSelectMultiple(newSelection)
    } else {
      onSelect(value)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{multiSelect ? "Select multiple options" : "Choose one option"}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {options.map((option) => {
            const isSelected = multiSelect ? selectedMultiple.includes(option.value) : selected === option.value

            return (
              <Button
                key={option.value}
                variant={isSelected ? "default" : "outline"}
                className={cn(
                  "h-auto p-4 flex flex-col items-start text-left",
                  isSelected && "bg-blue-600 hover:bg-blue-700",
                )}
                onClick={() => handleSelect(option.value)}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <span className="font-medium">{option.label}</span>
                  {option.hex && (
                    <div
                      className="w-4 h-4 rounded-full border border-gray-300"
                      style={{
                        background: option.hex.startsWith("linear-gradient") ? option.hex : option.hex,
                      }}
                    />
                  )}
                </div>
                <span className="text-xs opacity-80">{option.description}</span>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
