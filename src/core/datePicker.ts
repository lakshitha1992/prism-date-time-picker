import { DatePickerOptions, PrismPickerInstance } from './types';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function createDatePicker(
  container: HTMLElement,
  options: DatePickerOptions = {}
): PrismPickerInstance {
  const today = new Date();
  let currentMonth = options.initialDate ? options.initialDate.getMonth() : today.getMonth();
  let currentYear = options.initialDate ? options.initialDate.getFullYear() : today.getFullYear();
  let selectedDate: Date | null = options.initialDate || null;

  // Build DOM Structure
  container.innerHTML = `
    <div class="prism-card animate-in">
      <div class="prism-card-accent prism-card-accent-tl"></div>
      <div class="prism-card-accent prism-card-accent-br"></div>
      <div class="prism-header">
        <div class="prism-header-left">
          <div class="prism-icon-box indigo">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a5b4fc" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <div class="prism-title-desc">
            <h2 class="prism-title">Date</h2>
            <p class="prism-desc" id="prism-selectedDateLabel">Select a date</p>
          </div>
        </div>
        <div class="prism-nav-arrows">
          <button id="prism-prevMonth" class="prism-nav-btn" aria-label="Previous Month">
            <i class="fa-solid fa-chevron-left"></i>
          </button>
          <button id="prism-nextMonth" class="prism-nav-btn" aria-label="Next Month">
            <i class="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>

      <div class="prism-month-year">
        <span class="prism-month-label" id="prism-monthLabel"></span>
        <span class="prism-year-label" id="prism-yearLabel"></span>
      </div>

      <div class="prism-weekdays">
        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
      </div>

      <div class="prism-days" id="prism-daysGrid"></div>

      <div class="selection-bar" id="prism-selectionBar" style="display: none;">
        <div class="selection-left">
          <div class="selection-indicator"></div>
          <span class="selection-text" id="prism-selectionText"></span>
        </div>
        <button class="clear-btn" id="prism-clearDate">Clear</button>
      </div>

      <div class="prism-footer">
        <div class="prism-legend">
          <span class="legend-item">
            <span class="legend-dot selected"></span> Selected
          </span>
          <span class="legend-item">
            <span class="legend-dot today"></span> Today
          </span>
        </div>
        <div class="prism-actions">
          <button class="prism-btn prism-btn-text" id="prism-cancelDate">Cancel</button>
          <button class="prism-btn prism-btn-primary-indigo" id="prism-applyDate">Apply</button>
        </div>
      </div>
    </div>

    <!-- Notification overlay embedded locally in container to avoid global body pollution -->
    <div class="notification-overlay" id="prism-notificationOverlay">
      <div class="notification-card">
        <div style="position: relative; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
          <div class="check-glow"></div>
          <svg width="90" height="90" viewBox="0 0 70 70" style="position: relative; z-index: 10;">
            <circle class="checkmark-circle" cx="35" cy="35" r="30"/>
            <polyline class="checkmark-check" points="22,36 32,46 50,26"/>
          </svg>
        </div>
        <h3 class="prism-title" style="font-size: 1.25rem; margin-bottom: 0.5rem;" id="prism-notifTitle">Confirmed!</h3>
        <p class="prism-desc" style="max-width: 20rem; line-height: 1.5;" id="prism-notifMsg"></p>
      </div>
    </div>
  `;

  // Get Elements
  const daysGrid = container.querySelector('#prism-daysGrid') as HTMLElement;
  const monthLabel = container.querySelector('#prism-monthLabel') as HTMLElement;
  const yearLabel = container.querySelector('#prism-yearLabel') as HTMLElement;
  const selectedDateLabel = container.querySelector('#prism-selectedDateLabel') as HTMLElement;
  const selectionBar = container.querySelector('#prism-selectionBar') as HTMLElement;
  const selectionText = container.querySelector('#prism-selectionText') as HTMLElement;
  const prevMonthBtn = container.querySelector('#prism-prevMonth') as HTMLButtonElement;
  const nextMonthBtn = container.querySelector('#prism-nextMonth') as HTMLButtonElement;
  const clearDateBtn = container.querySelector('#prism-clearDate') as HTMLButtonElement;
  const cancelDateBtn = container.querySelector('#prism-cancelDate') as HTMLButtonElement;
  const applyDateBtn = container.querySelector('#prism-applyDate') as HTMLButtonElement;
  const notificationOverlay = container.querySelector('#prism-notificationOverlay') as HTMLElement;
  const notifTitle = container.querySelector('#prism-notifTitle') as HTMLElement;
  const notifMsg = container.querySelector('#prism-notifMsg') as HTMLElement;

  let notifTimeout: number | null = null;

  function showToast(msg: string, title = 'Confirmed!') {
    notifTitle.textContent = title;
    notifMsg.textContent = msg;

    notificationOverlay.classList.remove('show');
    // Force reflow
    void notificationOverlay.offsetWidth;
    notificationOverlay.classList.add('show');

    if (notifTimeout) clearTimeout(notifTimeout);
    notifTimeout = window.setTimeout(() => {
      notificationOverlay.classList.remove('show');
    }, 3400);
  }

  function addRippleEffect(e: MouseEvent, btn: HTMLButtonElement) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  }

  function renderCalendar() {
    daysGrid.innerHTML = '';
    monthLabel.textContent = MONTHS[currentMonth];
    yearLabel.textContent = String(currentYear);

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

    // Previous month trailing days
    for (let i = firstDay - 1; i >= 0; i--) {
      const btn = document.createElement('button');
      btn.className = 'day-cell prev-month';
      btn.textContent = String(daysInPrevMonth - i);
      btn.disabled = true;
      daysGrid.appendChild(btn);
    }

    // Current month days
    for (let d = 1; d <= daysInMonth; d++) {
      const btn = document.createElement('button');
      btn.className = 'day-cell';
      btn.textContent = String(d);

      const isToday = d === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
      const isSelected = selectedDate && d === selectedDate.getDate() && currentMonth === selectedDate.getMonth() && currentYear === selectedDate.getFullYear();

      if (isSelected) {
        btn.classList.add('selected-day');
      } else if (isToday) {
        btn.classList.add('today-ring');
      }

      btn.addEventListener('click', (e) => {
        addRippleEffect(e, btn);
        selectDate(d);
      });
      daysGrid.appendChild(btn);
    }

    // Fill remaining cells
    const totalCells = firstDay + daysInMonth;
    const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
    for (let i = 1; i <= remaining; i++) {
      const btn = document.createElement('button');
      btn.className = 'day-cell prev-month';
      btn.textContent = String(i);
      btn.disabled = true;
      daysGrid.appendChild(btn);
    }
  }

  function selectDate(day: number) {
    selectedDate = new Date(currentYear, currentMonth, day);
    renderCalendar();
    const formatted = selectedDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
    selectedDateLabel.textContent = formatted;
    selectionText.textContent = formatted;
    selectionBar.style.display = 'flex';
    // Re-trigger animation
    selectionBar.style.animation = 'none';
    void selectionBar.offsetHeight;
    selectionBar.style.animation = 'barSlideIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';

    if (options.onSelect) {
      options.onSelect(selectedDate);
    }
  }

  // Event Listeners
  const prevMonthHandler = () => {
    currentMonth--;
    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear--;
    }
    renderCalendar();
  };

  const nextMonthHandler = () => {
    currentMonth++;
    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }
    renderCalendar();
  };

  const clearDateHandler = () => {
    selectedDate = null;
    selectedDateLabel.textContent = 'Select a date';
    selectionBar.style.display = 'none';
    renderCalendar();
    if (options.onSelect) {
      // @ts-ignore
      options.onSelect(null);
    }
  };

  const cancelDateHandler = () => {
    selectedDate = null;
    selectedDateLabel.textContent = 'Select a date';
    selectionBar.style.display = 'none';
    renderCalendar();
    if (options.onCancel) {
      options.onCancel();
    }
  };

  const applyDateHandler = () => {
    if (selectedDate) {
      showToast('Date applied: ' + selectedDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }));
      if (options.onApply) {
        options.onApply(selectedDate);
      }
    } else {
      showToast('Please select a date first', 'Notice');
    }
  };

  const overlayClickHandler = (e: MouseEvent) => {
    if (e.target === notificationOverlay) {
      notificationOverlay.classList.remove('show');
      if (notifTimeout) clearTimeout(notifTimeout);
    }
  };

  prevMonthBtn.addEventListener('click', prevMonthHandler);
  nextMonthBtn.addEventListener('click', nextMonthHandler);
  clearDateBtn.addEventListener('click', clearDateHandler);
  cancelDateBtn.addEventListener('click', cancelDateHandler);
  applyDateBtn.addEventListener('click', applyDateHandler);
  notificationOverlay.addEventListener('click', overlayClickHandler);

  // Initialize
  if (selectedDate) {
    const formatted = selectedDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
    selectedDateLabel.textContent = formatted;
    selectionText.textContent = formatted;
    selectionBar.style.display = 'flex';
  }
  renderCalendar();

  return {
    destroy() {
      prevMonthBtn.removeEventListener('click', prevMonthHandler);
      nextMonthBtn.removeEventListener('click', nextMonthHandler);
      clearDateBtn.removeEventListener('click', clearDateHandler);
      cancelDateBtn.removeEventListener('click', cancelDateHandler);
      applyDateBtn.removeEventListener('click', applyDateHandler);
      notificationOverlay.removeEventListener('click', overlayClickHandler);
      if (notifTimeout) clearTimeout(notifTimeout);
      container.innerHTML = '';
    }
  };
}
