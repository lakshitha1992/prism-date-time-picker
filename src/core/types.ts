export interface DatePickerOptions {
  initialDate?: Date;
  onSelect?: (date: Date) => void;
  onApply?: (date: Date) => void;
  onCancel?: () => void;
}

export interface TimePickerOptions {
  initialHour?: number; // 1-12
  initialMinute?: number; // 0-59
  initialIsPM?: boolean;
  onSelect?: (time: { hour: number; minute: number; isPM: boolean }) => void;
  onConfirm?: (time: { hour: number; minute: number; isPM: boolean }) => void;
  onCancel?: () => void;
}

export interface PrismPickerInstance {
  destroy: () => void;
}
