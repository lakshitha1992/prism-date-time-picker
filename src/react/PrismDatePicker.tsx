import React, { useEffect, useRef } from 'react';
import { createDatePicker } from '../core/datePicker';
import { DatePickerOptions } from '../core/types';

export interface PrismDatePickerProps extends DatePickerOptions {
  className?: string;
}

export const PrismDatePicker: React.FC<PrismDatePickerProps> = ({
  initialDate,
  onSelect,
  onApply,
  onCancel,
  className
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const instance = createDatePicker(containerRef.current, {
      initialDate,
      onSelect,
      onApply,
      onCancel
    });

    return () => {
      instance.destroy();
    };
  }, [initialDate, onSelect, onApply, onCancel]);

  return <div ref={containerRef} className={className} />;
};
export default PrismDatePicker;
