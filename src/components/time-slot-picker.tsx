"use client"

import { useState, useEffect } from 'react';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from '@/lib/utils';

const generateTimeSlots = () => {
  const slots = [];
  const now = new Date();
  // Add 15 mins to current time to prevent ordering for the immediate past
  now.setMinutes(now.getMinutes() + 15);

  const openingTime = new Date();
  openingTime.setHours(6, 0, 0, 0); // 6:00 AM

  const closingTime = new Date();
  closingTime.setHours(20, 0, 0, 0); // 8:00 PM

  let currentTime = now > openingTime ? now : openingTime;

  // Round up to the next 15-minute interval
  const minutes = currentTime.getMinutes();
  const remainder = minutes % 15;
  if (remainder !== 0) {
    currentTime.setMinutes(minutes + (15 - remainder));
  }

  while (currentTime < closingTime) {
    slots.push(new Date(currentTime));
    currentTime.setMinutes(currentTime.getMinutes() + 15);
  }

  return slots;
};

interface TimeSlotPickerProps {
    selectedSlot: string | undefined;
    onSlotChange: (slot: string) => void;
}

export default function TimeSlotPicker({ selectedSlot, onSlotChange }: TimeSlotPickerProps) {
  const [timeSlots, setTimeSlots] = useState<Date[]>([]);
  
  useEffect(() => {
    const slots = generateTimeSlots();
    setTimeSlots(slots);
    // Set default selected slot to the first available one
    if (slots.length > 0 && !selectedSlot) {
        onSlotChange(slots[0].toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }))
    }
  }, []);

  if (timeSlots.length === 0) {
    return <p className="text-muted-foreground">Nenhum horário disponível para hoje.</p>;
  }

  return (
    <RadioGroup
      value={selectedSlot}
      onValueChange={onSlotChange}
      className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2"
    >
      {timeSlots.map(slot => {
        const timeString = slot.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        // Example of disabling a slot, can be extended with real data
        const isDisabled = false; 
        
        return (
          <div key={timeString}>
            <RadioGroupItem value={timeString} id={timeString} className="peer sr-only" disabled={isDisabled} />
            <Label
              htmlFor={timeString}
              className={cn(
                "flex items-center justify-center rounded-md border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-disabled])]:bg-muted-foreground/20 [&:has([data-disabled])]:border-muted-foreground/20 [&:has([data-disabled])]:text-muted-foreground",
                isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
              )}
            >
              {timeString}
            </Label>
          </div>
        )
      })}
    </RadioGroup>
  );
}
