import { TimePickerOptions, PrismPickerInstance } from './types';

const quickTimes = [
  { h: 9, m: 0 }, { h: 9, m: 30 }, { h: 10, m: 0 }, { h: 10, m: 30 },
  { h: 11, m: 0 }, { h: 12, m: 0 }, { h: 12, m: 30 }, { h: 1, m: 0 }
];

export function createTimePicker(
  container: HTMLElement,
  options: TimePickerOptions = {}
): PrismPickerInstance {
  let selectedHour = options.initialHour !== undefined ? options.initialHour : 10;
  let selectedMinute = options.initialMinute !== undefined ? options.initialMinute : 10;
  let isPM = options.initialIsPM !== undefined ? options.initialIsPM : false;

  const RING_CIRCUMFERENCE = 2 * Math.PI * 26;

  // Build DOM Structure
  container.innerHTML = `
    <div class="prism-card animate-in-delay">
      <div class="prism-card-accent prism-card-accent-tl"></div>
      <div class="prism-card-accent prism-card-accent-br"></div>
      
      <div class="prism-header">
        <div class="prism-header-left">
          <div class="prism-icon-box rose">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fda4af" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div class="prism-title-desc">
            <h2 class="prism-title">Time</h2>
            <p class="prism-desc" id="prism-selectedTimeLabel">Select time</p>
          </div>
        </div>
        <div class="prism-ampm-toggle">
          <button class="ampm-btn" id="prism-amBtn">AM</button>
          <button class="ampm-btn" id="prism-pmBtn">PM</button>
        </div>
      </div>

      <div class="digital-clock-container glow-pulse">
        <div class="digital-clock-layout">
          <!-- Hour -->
          <div class="digital-digit-box" id="prism-hourBox" tabindex="0">
            <button id="prism-hourUp" aria-label="Increase Hour"><i class="fa-solid fa-chevron-up"></i></button>
            <span class="digital-digit" id="prism-hourDisplay"></span>
            <button id="prism-hourDown" aria-label="Decrease Hour"><i class="fa-solid fa-chevron-down"></i></button>
            <span class="digital-label">Hour</span>
          </div>

          <span class="pulse-colon">:</span>

          <!-- Minute -->
          <div class="digital-digit-box" id="prism-minuteBox" tabindex="0">
            <button id="prism-minuteUp" aria-label="Increase Minute"><i class="fa-solid fa-chevron-up"></i></button>
            <span class="digital-digit rose" id="prism-minuteDisplay"></span>
            <button id="prism-minuteDown" aria-label="Decrease Minute"><i class="fa-solid fa-chevron-down"></i></button>
            <span class="digital-label">Min</span>
          </div>

          <!-- Seconds -->
          <div class="seconds-display-box">
            <div class="seconds-ring-wrapper">
              <svg viewBox="0 0 60 60" class="seconds-ring-svg">
                <circle cx="30" cy="30" r="26" class="seconds-ring-bg"/>
                <circle id="prism-secondsRing" cx="30" cy="30" r="26" class="seconds-ring-progress"/>
              </svg>
              <span class="seconds-digit" id="prism-secondsDisplay">00</span>
            </div>
            <span class="digital-label">Sec</span>
          </div>
        </div>
        <span id="prism-ampmLabel" style="display: none;">AM</span>
      </div>

      <div class="quick-time-chips" id="prism-timeChips"></div>

      <div class="prism-footer">
        <div class="time-footer-left">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          <span id="prism-timeFooterLabel"></span>
        </div>
        <div class="prism-actions">
          <button class="prism-btn prism-btn-text" id="prism-cancelTime">Cancel</button>
          <button class="prism-btn prism-btn-primary-rose" id="prism-confirmTime">Confirm</button>
        </div>
      </div>
    </div>

    <!-- Notification overlay embedded locally in container -->
    <div class="notification-overlay" id="prism-timeNotificationOverlay">
      <div class="notification-card">
        <div style="position: relative; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
          <div class="check-glow"></div>
          <svg width="90" height="90" viewBox="0 0 70 70" style="position: relative; z-index: 10;">
            <circle class="checkmark-circle" cx="35" cy="35" r="30"/>
            <polyline class="checkmark-check" points="22,36 32,46 50,26"/>
          </svg>
        </div>
        <h3 class="prism-title" style="font-size: 1.25rem; margin-bottom: 0.5rem;" id="prism-timeNotifTitle">Confirmed!</h3>
        <p class="prism-desc" style="max-width: 20rem; line-height: 1.5;" id="prism-timeNotifMsg"></p>
      </div>
    </div>
  `;

  // Get Elements
  const hourDisplay = container.querySelector('#prism-hourDisplay') as HTMLElement;
  const minuteDisplay = container.querySelector('#prism-minuteDisplay') as HTMLElement;
  const ampmLabel = container.querySelector('#prism-ampmLabel') as HTMLElement;
  const timeFooterLabel = container.querySelector('#prism-timeFooterLabel') as HTMLElement;
  const selectedTimeLabel = container.querySelector('#prism-selectedTimeLabel') as HTMLElement;
  const secondsDisplay = container.querySelector('#prism-secondsDisplay') as HTMLElement;
  const secondsRing = container.querySelector('#prism-secondsRing') as HTMLElement;
  const timeChipsContainer = container.querySelector('#prism-timeChips') as HTMLElement;
  const amBtn = container.querySelector('#prism-amBtn') as HTMLButtonElement;
  const pmBtn = container.querySelector('#prism-pmBtn') as HTMLButtonElement;
  const hourBox = container.querySelector('#prism-hourBox') as HTMLElement;
  const minuteBox = container.querySelector('#prism-minuteBox') as HTMLElement;

  const hourUp = container.querySelector('#prism-hourUp') as HTMLButtonElement;
  const hourDown = container.querySelector('#prism-hourDown') as HTMLButtonElement;
  const minuteUp = container.querySelector('#prism-minuteUp') as HTMLButtonElement;
  const minuteDown = container.querySelector('#prism-minuteDown') as HTMLButtonElement;

  const cancelTimeBtn = container.querySelector('#prism-cancelTime') as HTMLButtonElement;
  const confirmTimeBtn = container.querySelector('#prism-confirmTime') as HTMLButtonElement;

  const notificationOverlay = container.querySelector('#prism-timeNotificationOverlay') as HTMLElement;
  const notifTitle = container.querySelector('#prism-timeNotifTitle') as HTMLElement;
  const notifMsg = container.querySelector('#prism-timeNotifMsg') as HTMLElement;

  let notifTimeout: number | null = null;
  let animationFrameId: number | null = null;

  function showToast(msg: string, title = 'Confirmed!') {
    notifTitle.textContent = title;
    notifMsg.textContent = msg;

    notificationOverlay.classList.remove('show');
    void notificationOverlay.offsetWidth;
    notificationOverlay.classList.add('show');

    if (notifTimeout) clearTimeout(notifTimeout);
    notifTimeout = window.setTimeout(() => {
      notificationOverlay.classList.remove('show');
    }, 3400);
  }

  function updateTimeDisplay() {
    hourDisplay.textContent = String(selectedHour).padStart(2, '0');
    minuteDisplay.textContent = String(selectedMinute).padStart(2, '0');
    const period = isPM ? 'PM' : 'AM';
    ampmLabel.textContent = period;

    if (isPM) {
      pmBtn.classList.add('active-ampm');
      amBtn.classList.remove('active-ampm');
    } else {
      amBtn.classList.add('active-ampm');
      pmBtn.classList.remove('active-ampm');
    }

    const timeStr = `${String(selectedHour).padStart(2, '0')}:${String(selectedMinute).padStart(2, '0')} ${period}`;
    timeFooterLabel.textContent = timeStr;
    selectedTimeLabel.textContent = timeStr;
    renderTimeChips();

    if (options.onSelect) {
      options.onSelect({ hour: selectedHour, minute: selectedMinute, isPM });
    }
  }

  function tickSeconds() {
    const now = new Date();
    const sec = now.getSeconds();
    secondsDisplay.textContent = String(sec).padStart(2, '0');
    const offset = RING_CIRCUMFERENCE - (sec / 60) * RING_CIRCUMFERENCE;
    secondsRing.setAttribute('stroke-dashoffset', String(offset));
    
    const timeout = 1000 - now.getMilliseconds();
    const timeoutId = window.setTimeout(() => {
      animationFrameId = requestAnimationFrame(tickSeconds);
    }, timeout);
    
    // store timeout id on a global or helper to clear it
    (tickSeconds as any).currentTimeoutId = timeoutId;
  }

  function renderTimeChips() {
    timeChipsContainer.innerHTML = '';
    quickTimes.forEach(t => {
      const btn = document.createElement('button');
      const label = `${String(t.h).padStart(2, '0')}:${String(t.m).padStart(2, '0')}`;
      btn.textContent = label;
      btn.className = 'time-chip';
      if (t.h === selectedHour && t.m === selectedMinute) {
        btn.classList.add('active');
      }
      btn.addEventListener('click', () => {
        selectedHour = t.h;
        selectedMinute = t.m;
        updateTimeDisplay();
      });
      timeChipsContainer.appendChild(btn);
    });
  }

  // Handlers
  const hourUpHandler = () => {
    selectedHour = selectedHour >= 12 ? 1 : selectedHour + 1;
    updateTimeDisplay();
  };
  const hourDownHandler = () => {
    selectedHour = selectedHour <= 1 ? 12 : selectedHour - 1;
    updateTimeDisplay();
  };
  const minuteUpHandler = () => {
    selectedMinute = (selectedMinute + 1) % 60;
    updateTimeDisplay();
  };
  const minuteDownHandler = () => {
    selectedMinute = selectedMinute <= 0 ? 59 : selectedMinute - 1;
    updateTimeDisplay();
  };

  const hourWheelHandler = (e: WheelEvent) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      selectedHour = selectedHour >= 12 ? 1 : selectedHour + 1;
    } else {
      selectedHour = selectedHour <= 1 ? 12 : selectedHour - 1;
    }
    updateTimeDisplay();
  };

  const minuteWheelHandler = (e: WheelEvent) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      selectedMinute = (selectedMinute + 1) % 60;
    } else {
      selectedMinute = selectedMinute <= 0 ? 59 : selectedMinute - 1;
    }
    updateTimeDisplay();
  };

  const amBtnHandler = () => {
    isPM = false;
    updateTimeDisplay();
  };

  const pmBtnHandler = () => {
    isPM = true;
    updateTimeDisplay();
  };

  const cancelTimeHandler = () => {
    selectedHour = 12;
    selectedMinute = 0;
    isPM = false;
    updateTimeDisplay();
    if (options.onCancel) {
      options.onCancel();
    }
  };

  const confirmTimeHandler = () => {
    const period = isPM ? 'PM' : 'AM';
    const msg = `Time confirmed: ${String(selectedHour).padStart(2, '0')}:${String(selectedMinute).padStart(2, '0')} ${period}`;
    showToast(msg);
    if (options.onConfirm) {
      options.onConfirm({ hour: selectedHour, minute: selectedMinute, isPM });
    }
  };

  const keyboardHandler = (e: KeyboardEvent) => {
    if (e.key === 'ArrowUp' && document.activeElement === hourBox) {
      e.preventDefault();
      hourUpHandler();
    }
    if (e.key === 'ArrowDown' && document.activeElement === hourBox) {
      e.preventDefault();
      hourDownHandler();
    }
    if (e.key === 'ArrowUp' && document.activeElement === minuteBox) {
      e.preventDefault();
      minuteUpHandler();
    }
    if (e.key === 'ArrowDown' && document.activeElement === minuteBox) {
      e.preventDefault();
      minuteDownHandler();
    }
  };

  // Add listeners
  hourUp.addEventListener('click', hourUpHandler);
  hourDown.addEventListener('click', hourDownHandler);
  minuteUp.addEventListener('click', minuteUpHandler);
  minuteDown.addEventListener('click', minuteDownHandler);

  hourBox.addEventListener('wheel', hourWheelHandler, { passive: false });
  minuteBox.addEventListener('wheel', minuteWheelHandler, { passive: false });

  amBtn.addEventListener('click', amBtnHandler);
  pmBtn.addEventListener('click', pmBtnHandler);

  cancelTimeBtn.addEventListener('click', cancelTimeHandler);
  confirmTimeBtn.addEventListener('click', confirmTimeHandler);

  document.addEventListener('keydown', keyboardHandler);

  notificationOverlay.addEventListener('click', (e) => {
    if (e.target === notificationOverlay) {
      notificationOverlay.classList.remove('show');
      if (notifTimeout) clearTimeout(notifTimeout);
    }
  });

  // Init
  updateTimeDisplay();
  tickSeconds();

  return {
    destroy() {
      hourUp.removeEventListener('click', hourUpHandler);
      hourDown.removeEventListener('click', hourDownHandler);
      minuteUp.removeEventListener('click', minuteUpHandler);
      minuteDown.removeEventListener('click', minuteDownHandler);
      hourBox.removeEventListener('wheel', hourWheelHandler);
      minuteBox.removeEventListener('wheel', minuteWheelHandler);
      amBtn.removeEventListener('click', amBtnHandler);
      pmBtn.removeEventListener('click', pmBtnHandler);
      cancelTimeBtn.removeEventListener('click', cancelTimeHandler);
      confirmTimeBtn.removeEventListener('click', confirmTimeHandler);
      document.removeEventListener('keydown', keyboardHandler);
      
      if (notifTimeout) clearTimeout(notifTimeout);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if ((tickSeconds as any).currentTimeoutId) clearTimeout((tickSeconds as any).currentTimeoutId);
      container.innerHTML = '';
    }
  };
}
