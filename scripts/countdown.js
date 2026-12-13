// Create one reusable countdown for any product with a countdownDays value.
const countdownEndTimes = new Map();

export function renderCountdown(product) {
    if (!Number.isFinite(product.countdownDays) || product.countdownDays <= 0) return "";

    const productKey = `${product.brand}:${product.title}`;
    let endTime = countdownEndTimes.get(productKey);
    if (endTime === undefined) {
        endTime = Date.now() + product.countdownDays * 24 * 60 * 60 * 1000;
        countdownEndTimes.set(productKey, endTime);
    }

    return `
        <div class="countdown-timer" data-countdown-end="${endTime}" role="timer" aria-label="Time remaining for ${product.title}">
            <span class="countdown-unit"><span data-countdown-unit="days">00</span><small>Days</small></span>
            <span aria-hidden="true">:</span>
            <span class="countdown-unit"><span data-countdown-unit="hours">00</span><small>Hours</small></span>
            <span aria-hidden="true">:</span>
            <span class="countdown-unit"><span data-countdown-unit="minutes">00</span><small>Minutes</small></span>
            <span aria-hidden="true">:</span>
            <span class="countdown-unit"><span data-countdown-unit="seconds">00</span><small>Secs</small></span>
        </div>
    `;
}

// Update only countdowns rendered inside the Deals Of The Week carousel.
export function setupCountdownTimers() {
    function updateCountdowns() {
        document.querySelectorAll(".p-deals .countdown-timer").forEach((timer) => {
            const endTime = Number(timer.dataset.countdownEnd);
            const remainingSeconds = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
            const units = {
                days: Math.floor(remainingSeconds / 86400),
                hours: Math.floor((remainingSeconds % 86400) / 3600),
                minutes: Math.floor((remainingSeconds % 3600) / 60),
                seconds: remainingSeconds % 60
            };

            Object.entries(units).forEach(([unit, value]) => {
                const display = timer.querySelector(`[data-countdown-unit="${unit}"]`);
                if (display) display.textContent = String(value).padStart(2, "0");
            });
        });
    }

    updateCountdowns();
    window.setInterval(updateCountdowns, 1000);
}
