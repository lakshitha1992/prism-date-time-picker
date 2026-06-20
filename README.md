# 💎 Prism Date & Time Picker

<p align="center">
  <img src="https://img.shields.io/npm/v/prism-date-time-picker?color=indigo&style=for-the-badge" alt="npm version" />
  <img src="https://img.shields.io/github/license/lakshitha1992/prism-date-time-picker?color=rose&style=for-the-badge" alt="license" />
  <img src="https://img.shields.io/github/stars/lakshitha1992/prism-date-time-picker?color=teal&style=for-the-badge" alt="stars" />
</p>

A premium, glassmorphic **Date and Time Picker** library designed to elevate your user interfaces. Fully typed, zero-Tailwind dependencies, and engineered to work seamlessly in both **Vanilla JavaScript** and **React** environments.

---

## ✨ Features

- **🎨 Premium Glassmorphic Aesthetic**: Beautiful translucent dark mode panels with neon glow rings, harmonized HSL color schemes, and modern micro-animations.
- **⚡ Zero Tailwind Dependency**: All layouts, grid configurations, and visual variables are fully compiled into clean static CSS. No configuration needed on your bundler or host project.
- **📦 Multi-Framework Core**: Uses a modular core built on Vanilla TypeScript, wrapped in lightweight React components.
- **🕒 Interactive Time Display**: Features a responsive digital clock, scroll wheel and chevron adjustments, dynamic SVG circular progress ticking for seconds, and quick-time selection chips.
- **📅 Smart Calendar**: Elegant navigation with active ripple animations, selected-date memory, custom legends, and confetti confirmation overlay triggers.
- **🎛️ Scoped Themes**: Fully themeable using CSS Variables. Customize colors, borders, typography, and size with zero complexity.

---

## 🚀 Quick Start

### Installation

```bash
npm install prism-date-time-picker
```

---

## 📖 Usage Guide

### 1. Vanilla JavaScript / HTML

Import pickers directly as ES modules and mount them to any DOM container:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Prism Picker Demo</title>
  <!-- Load the stylesheet -->
  <link rel="stylesheet" href="node_modules/prism-date-time-picker/dist/style.css">
  <style>
    body { background: #0a0f1e; color: #fff; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
    .picker-wrapper { display: flex; gap: 20px; flex-wrap: wrap; }
  </style>
</head>
<body>

  <div class="picker-wrapper">
    <div id="date-picker"></div>
    <div id="time-picker"></div>
  </div>

  <script type="module">
    import { createDatePicker, createTimePicker } from 'prism-date-time-picker';

    // Mount Date Picker
    createDatePicker(document.getElementById('date-picker'), {
      initialDate: new Date(),
      onApply: (date) => console.log('Applied Date:', date),
      onCancel: () => console.log('Date picking cancelled')
    });

    // Mount Time Picker
    createTimePicker(document.getElementById('time-picker'), {
      initialHour: 10,
      initialMinute: 10,
      initialIsPM: false,
      onConfirm: (time) => console.log('Confirmed Time:', time)
    });
  </script>
</body>
</html>
```

---

### 2. React (Next.js / Vite / Create React App)

Simply import components and load the CSS file.

```tsx
import React, { useState } from 'react';
import { PrismDatePicker, PrismTimePicker } from 'prism-date-time-picker/react';
import 'prism-date-time-picker/dist/style.css'; // Load global CSS styles

export default function AppointmentForm() {
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<{ hour: number; minute: number; isPM: boolean } | null>(null);

  return (
    <div className="appointment-container">
      <h3>Book Your Schedule</h3>
      
      <div className="picker-grid">
        <PrismDatePicker
          initialDate={new Date()}
          onApply={(selectedDate) => setDate(selectedDate)}
        />

        <PrismTimePicker
          initialHour={9}
          initialMinute={0}
          initialIsPM={false}
          onConfirm={(selectedTime) => setTime(selectedTime)}
        />
      </div>
      
      {date && time && (
        <p>Selected: {date.toDateString()} at {time.hour}:{time.minute} {time.isPM ? 'PM' : 'AM'}</p>
      )}
    </div>
  );
}
```

---

## 🎨 Theme Customization

Prism Picker is styled using native CSS Variables. You can overwrite these variables in your global CSS to match your application's colors:

```css
:root {
  /* Panels & Cards */
  --prism-bg-deep: #0a0f1e;                /* Background mesh shadow base */
  --prism-gradient-card: linear-gradient(  /* Glassmorphic card gradients */
    160deg, 
    rgba(30, 41, 67, 0.75) 0%, 
    rgba(15, 23, 42, 0.85) 40%, 
    rgba(10, 16, 30, 0.9) 100%
  );
  
  /* Borders */
  --prism-border-subtle: rgba(148, 163, 184, 0.1);
  --prism-border-glow: rgba(99, 102, 241, 0.25);
  
  /* Brand Glow Accents */
  --prism-accent-indigo: #6366f1;          /* Calendar selections */
  --prism-accent-rose: #f43f5e;            /* Timepicker clock highlights */
  --prism-accent-violet: #8b5cf6;          /* Gradient offsets */
  --prism-accent-teal: #14b8a6;            /* Secondary icons */
  
  /* Typography */
  --prism-text-primary: #f1f5f9;
  --prism-text-secondary: #94a3b8;
  --prism-text-muted: #64748b;
}
```

To make cards smaller, override width styles:
```css
.prism-card {
  max-width: 320px; /* Slimmer card width */
  border-radius: 1.5rem; /* Rounder card shapes */
}
```

---

## 🛠️ Configuration API

### `createDatePicker` (Vanilla JS) / `<PrismDatePicker />` (React)
| Option / Prop | Type | Default | Description |
|---|---|---|---|
| `initialDate` | `Date` | `new Date()` | The starting date selected. |
| `onSelect` | `(date: Date) => void` | `undefined` | Callback triggered when a date cell is clicked. |
| `onApply` | `(date: Date) => void` | `undefined` | Callback triggered when the "Apply" button is clicked. |
| `onCancel` | `() => void` | `undefined` | Callback triggered when "Cancel" or "Clear" is clicked. |

### `createTimePicker` (Vanilla JS) / `<PrismTimePicker />` (React)
| Option / Prop | Type | Default | Description |
|---|---|---|---|
| `initialHour` | `number` | `10` | Hour selection (1-12). |
| `initialMinute` | `number` | `10` | Minute selection (0-59). |
| `initialIsPM` | `boolean` | `false` | PM vs AM setting flag. |
| `onSelect` | `(time) => void` | `undefined` | Callback on any digit adjustment. |
| `onConfirm` | `(time) => void` | `undefined` | Callback when "Confirm" button is clicked. |

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/lakshitha1992/prism-date-time-picker/issues).

## 🧑‍💻 Author

Developed and Maintained by **Lakshitha**
- GitHub: [@lakshitha1992](https://github.com/lakshitha1992)
- Repository: [lakshitha1992/prism-date-time-picker](https://github.com/lakshitha1992/prism-date-time-picker)

## 📄 License

This project is licensed under the [ISC License](LICENSE).
