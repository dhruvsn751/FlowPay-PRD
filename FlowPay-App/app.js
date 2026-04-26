document.addEventListener('DOMContentLoaded', () => {
    // Views
    const dashboardView = document.getElementById('dashboard-view');
    const sendMoneyView = document.getElementById('send-money-view');
    const successOverlay = document.getElementById('success-overlay');

    // Buttons
    const btnSendMoney = document.getElementById('btn-send-money');
    const btnBack = document.getElementById('btn-back');
    const btnPay = document.getElementById('pay-button');
    const btnDone = document.getElementById('btn-done');

    // Inputs & Displays
    const amountWholeDisplay = document.getElementById('amount-whole');
    const amountDecimalDisplay = document.getElementById('amount-decimal');
    const keys = document.querySelectorAll('.key');
    const amountPills = document.querySelectorAll('.amount-pill');
    const successMessage = document.getElementById('success-message');

    // State
    let currentAmountStr = '55'; // default to match design
    let currentDecimalStr = '00';
    let isEditingDecimal = false;

    // --- NAVIGATION LOGIC ---

    btnSendMoney.addEventListener('click', () => {
        // Switch view
        dashboardView.classList.remove('active');
        dashboardView.classList.add('hidden', 'left');
        
        sendMoneyView.classList.remove('hidden', 'right');
        sendMoneyView.classList.add('active');
    });

    btnBack.addEventListener('click', () => {
        // Switch view back
        sendMoneyView.classList.remove('active');
        sendMoneyView.classList.add('hidden', 'right');
        
        dashboardView.classList.remove('hidden', 'left');
        dashboardView.classList.add('active');
    });

    // --- KEYPAD LOGIC ---

    function updateAmountDisplay() {
        if (currentAmountStr === '') currentAmountStr = '0';
        
        amountWholeDisplay.textContent = currentAmountStr;
        amountDecimalDisplay.textContent = '.' + currentDecimalStr;
        
        const num = parseFloat(currentAmountStr + '.' + currentDecimalStr);
        // Update Pay Button State
        if (num > 0) {
            btnPay.classList.remove('disabled');
        } else {
            btnPay.classList.add('disabled');
        }
    }

    keys.forEach(key => {
        key.addEventListener('click', () => {
            const val = key.textContent;
            
            if (key.id === 'key-delete' || key.querySelector('svg')) {
                // Delete
                if (isEditingDecimal) {
                    if (currentDecimalStr.length > 0) {
                        currentDecimalStr = currentDecimalStr.slice(0, -1);
                    }
                    if (currentDecimalStr === '') {
                        isEditingDecimal = false;
                        currentDecimalStr = '00';
                    }
                } else {
                    currentAmountStr = currentAmountStr.slice(0, -1);
                    if (currentAmountStr === '') currentAmountStr = '0';
                }
            } else if (val === '.') {
                isEditingDecimal = true;
                currentDecimalStr = '';
            } else {
                if (isEditingDecimal) {
                    if (currentDecimalStr.length < 2) {
                        currentDecimalStr += val;
                    }
                } else {
                    if (currentAmountStr === '0') {
                        currentAmountStr = val;
                    } else if (currentAmountStr.length < 5) {
                        currentAmountStr += val;
                    }
                }
            }
            
            // Format fallback
            if (currentDecimalStr === '' && !isEditingDecimal) currentDecimalStr = '00';

            updateAmountDisplay();
            
            // Haptic feedback simulation
            if (navigator.vibrate) navigator.vibrate(50);
        });
    });

    // Quick Amounts
    amountPills.forEach(btn => {
        btn.addEventListener('click', () => {
            currentAmountStr = btn.getAttribute('data-val');
            currentDecimalStr = '00';
            isEditingDecimal = false;
            updateAmountDisplay();
            if (navigator.vibrate) navigator.vibrate(50);
        });
    });

    // --- RECIPIENT SELECTION ---
    const recipients = document.querySelectorAll('.recipient-item .avatar-wrapper:not(.add-new)');
    recipients.forEach(r => {
        r.addEventListener('click', () => {
            recipients.forEach(req => req.classList.remove('active'));
            r.classList.add('active');
        });
    });

    // --- PAYMENT SUCCESS LOGIC ---
    
    btnPay.addEventListener('click', () => {
        if (btnPay.classList.contains('disabled')) return;
        
        btnPay.innerHTML = '<i data-feather="loader" class="spin"></i> Processing...';
        feather.replace();
        
        setTimeout(() => {
            const activeRecipient = document.querySelector('.avatar-wrapper.active + .recipient-name').textContent;
            successMessage.textContent = `You sent $${currentAmountStr}.${currentDecimalStr} to ${activeRecipient}`;
            successOverlay.classList.remove('hidden');
            
            btnPay.innerHTML = 'Send Money';
            feather.replace();
        }, 1200);
    });

    btnDone.addEventListener('click', () => {
        successOverlay.classList.add('hidden');
        
        sendMoneyView.classList.remove('active');
        sendMoneyView.classList.add('hidden', 'right');
        
        dashboardView.classList.remove('hidden', 'left');
        dashboardView.classList.add('active');
    });
});
