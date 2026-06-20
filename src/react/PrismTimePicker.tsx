import React, { useEffect, useRef } from 'react';
import { createTimePicker } from '../core/timePicker';
import { TimePickerOptions } from '../core/types';

export interface PrismTimePickerProps extends TimePickerOptions {
  className?: string;
}

export const PrismTimePicker: React.FC<PrismTimePickerProps> = ({
  initialHour,
  initialMinute,
  initialIsPM,
  onSelect,
  onConfirm,
  onCancel,
  className
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const instance = createTimePicker(containerRef.current, {
      initialHour,
      initialMinute,
      initialIsPM,
      onSelect,
      onConfirm,
      onCancel
    });

    return () => {
      instance.destroy();
    };
  }, [initialHour, initialMinute, initialIsPM, onSelect, onConfirm, onCancel]);

  return <div ref={containerRef} className={className} />;
};
export default PrismTimePicker;
