<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
    <title>NeoPay | Halaman Pembayaran Keren</title>
    <!-- Google Fonts & Font Awesome -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700;14..32,800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', sans-serif;
            background: linear-gradient(145deg, #0b0e1a 0%, #10141f 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            position: relative;
            overflow-x: hidden;
        }

        /* Latar belakang efek bercahaya */
        body::before {
            content: '';
            position: absolute;
            width: 150%;
            height: 150%;
            top: -25%;
            left: -25%;
            background: radial-gradient(circle at 30% 20%, rgba(0, 255, 255, 0.08), transparent 60%);
            pointer-events: none;
            z-index: 0;
        }

        body::after {
            content: '';
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            background: radial-gradient(circle at 70% 80%, rgba(111, 0, 255, 0.08), transparent 70%);
            pointer-events: none;
        }

        /* Container utama */
        .payment-container {
            max-width: 1320px;
            width: 100%;
            position: relative;
            z-index: 2;
            animation: fadeInUp 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1);
        }

        /* Layout grid: kiri detail pesanan, kanan form pembayaran */
        .payment-grid {
            display: grid;
            grid-template-columns: 1fr 1.15fr;
            gap: 1.8rem;
        }

        /* Card style modern glassmorphism + soft shadow */
        .card {
            background: rgba(18, 22, 35, 0.75);
            backdrop-filter: blur(12px);
            border-radius: 2rem;
            border: 1px solid rgba(72, 187, 255, 0.2);
            box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.4), 0 0 0 0.5px rgba(255, 255, 255, 0.03) inset;
            transition: transform 0.25s ease, border-color 0.2s;
            overflow: hidden;
        }

        .card:hover {
            border-color: rgba(0, 212, 255, 0.4);
            box-shadow: 0 24px 48px -16px rgba(0, 0, 0, 0.5);
        }

        /* Inner spacing */
        .order-summary {
            padding: 1.8rem;
        }

        .payment-methods {
            padding: 1.8rem;
        }

        /* Header order */
        .section-title {
            font-size: 1.5rem;
            font-weight: 700;
            background: linear-gradient(135deg, #FFFFFF, #A0C0FF);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
            gap: 0.6rem;
            letter-spacing: -0.3px;
        }

        .section-title i {
            background: linear-gradient(145deg, #2b6eff, #00c3ff);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            font-size: 1.7rem;
        }

        /* Item produk */
        .product-item {
            display: flex;
            gap: 1rem;
            margin-bottom: 1.5rem;
            padding-bottom: 1.5rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .product-img {
            width: 70px;
            height: 70px;
            background: linear-gradient(145deg, #1e2a3a, #0f1422);
            border-radius: 1.2rem;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2rem;
            color: #3b82f6;
            box-shadow: 0 8px 14px -6px rgba(0, 0, 0, 0.3);
        }

        .product-info h4 {
            font-size: 1.2rem;
            font-weight: 600;
            color: white;
            margin-bottom: 0.25rem;
        }

        .product-info p {
            font-size: 0.8rem;
            color: #9aa4bf;
            margin-bottom: 0.5rem;
        }

        .product-price {
            font-weight: 700;
            color: #78e4ff;
            font-size: 1rem;
        }

        /* Detail ringkasan */
        .price-row {
            display: flex;
            justify-content: space-between;
            padding: 0.6rem 0;
            color: #d1dbf0;
            font-size: 0.95rem;
        }

        .price-row.total {
            margin-top: 1rem;
            padding-top: 1rem;
            border-top: 2px dashed rgba(120, 228, 255, 0.3);
            font-weight: 800;
            font-size: 1.3rem;
            color: white;
        }

        .total-amount {
            color: #00e0ff;
            font-weight: 800;
            letter-spacing: -0.5px;
        }

        /* Pilihan metode pembayaran */
        .method-options {
            display: flex;
            flex-direction: column;
            gap: 0.9rem;
            margin-bottom: 2rem;
        }

        .pay-option {
            background: rgba(12, 16, 28, 0.7);
            border-radius: 1.2rem;
            padding: 0.2rem 1rem 0.2rem 0.8rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            cursor: pointer;
            transition: all 0.2s;
            border: 1px solid rgba(72, 187, 255, 0.2);
        }

        .pay-option.selected {
            background: linear-gradient(105deg, rgba(37, 99, 235, 0.2), rgba(0, 200, 255, 0.1));
            border-color: #3b82f6;
            box-shadow: 0 0 8px rgba(59, 130, 246, 0.3);
        }

        .option-left {
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 0.8rem 0;
        }

        .option-left i {
            font-size: 1.8rem;
            width: 2rem;
            color: #b9d0ff;
        }

        .option-left span {
            font-weight: 500;
            color: #f0f3fc;
        }

        .radio-custom {
            width: 1.2rem;
            height: 1.2rem;
            border-radius: 50%;
            border: 2px solid #5f7fbf;
            background: transparent;
            position: relative;
        }

        .pay-option.selected .radio-custom {
            border-color: #00e0ff;
            background: rgba(0, 224, 255, 0.2);
            box-shadow: 0 0 5px #00e0ff;
        }

        .pay-option.selected .radio-custom::after {
            content: '';
            width: 0.6rem;
            height: 0.6rem;
            background: #00e0ff;
            border-radius: 50%;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }

        /* Form input grup */
        .input-group {
            margin-bottom: 1.4rem;
        }

        .input-group label {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.8rem;
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #adc6ff;
            margin-bottom: 0.5rem;
        }

        .input-group input {
            width: 100%;
            background: rgba(8, 12, 22, 0.7);
            border: 1px solid #2d3b5a;
            border-radius: 1rem;
            padding: 0.9rem 1rem;
            font-size: 1rem;
            color: white;
            font-family: 'Inter', monospace;
            transition: all 0.2s;
            outline: none;
        }

        .input-group input:focus {
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
        }

        .row-2cols {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
        }

        /* Tombol CTA keren */
        .pay-button {
            width: 100%;
            background: linear-gradient(95deg, #2563eb, #0ea5e9);
            border: none;
            border-radius: 2rem;
            padding: 1rem;
            font-size: 1.1rem;
            font-weight: 700;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.8rem;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-top: 1.5rem;
            box-shadow: 0 10px 20px -5px rgba(0, 100, 255, 0.3);
        }

        .pay-button i {
            font-size: 1.2rem;
            transition: transform 0.2s;
        }

        .pay-button:hover {
            transform: translateY(-2px);
            background: linear-gradient(95deg, #3b82f6, #38bdf8);
            box-shadow: 0 16px 28px -8px rgba(0, 150, 255, 0.5);
        }

        .pay-button:active {
            transform: scale(0.98);
        }

        /* Notifikasi toast style */
        .toast-notif {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.85);
            backdrop-filter: blur(16px);
            padding: 0.8rem 1.8rem;
            border-radius: 3rem;
            display: flex;
            align-items: center;
            gap: 12px;
            color: white;
            font-weight: 500;
            border-left: 4px solid #0ea5e9;
            z-index: 1000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            font-size: 0.9rem;
            pointer-events: none;
            box-shadow: 0 10px 25px -5px black;
        }

        .toast-notif.show {
            opacity: 1;
            visibility: visible;
            bottom: 40px;
        }

        /* efek shimmer pada tombol */
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        /* Responsive */
        @media (max-width: 900px) {
            .payment-grid {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
            body {
                padding: 1rem;
            }
        }

        /* styling untuk CVV / kecil */
        .input-sm {
            font-size: 0.9rem;
        }

        .badge-secure {
            margin-top: 1rem;
            text-align: center;
            font-size: 0.75rem;
            color: #6f7c9b;
            display: flex;
            justify-content: center;
            gap: 1rem;
        }

        .badge-secure i {
            color: #3b82f6;
        }

        footer {
            margin-top: 1.5rem;
            text-align: center;
            font-size: 0.7rem;
            color: #4f5a7a;
        }
    </style>
</head>
<body>
    <div class="payment-container">
        <div class="payment-grid">
            <!-- KIRI : Detail Pesanan -->
            <div class="card order-summary">
                <div class="section-title">
                    <i class="fas fa-shopping-bag"></i> 
                    <span>Ringkasan Pesanan</span>
                </div>
                <div class="product-item">
                    <div class="product-img">
                        <i class="fas fa-headphones"></i>
                    </div>
                    <div class="product-info">
                        <h4>NeoX Pro Wireless</h4>
                        <p>Headphone noise canceling · garansi 2 tahun</p>
                        <div class="product-price">Rp 899.000</div>
                    </div>
                </div>
                <div class="product-item">
                    <div class="product-img">
                        <i class="fas fa-mouse"></i>
                    </div>
                    <div class="product-info">
                        <h4>Photon Gaming Mouse</h4>
                        <p>RGB 16K DPI, nirkabel ultra ringan</p>
                        <div class="product-price">Rp 479.000</div>
                    </div>
                </div>

                <div class="price-row">
                    <span>Subtotal</span>
                    <span>Rp 1.378.000</span>
                </div>
                <div class="price-row">
                    <span>Diskon (Member)</span>
                    <span style="color:#58d68d;">- Rp 79.000</span>
                </div>
                <div class="price-row">
                    <span>Biaya admin</span>
                    <span>Rp 5.000</span>
                </div>
                <div class="price-row total">
                    <span>Total Tagihan</span>
                    <span class="total-amount">Rp 1.304.000</span>
                </div>
                <div class="badge-secure">
                    <span><i class="fas fa-lock"></i> Pembayaran Aman</span>
                    <span><i class="fas fa-shield-alt"></i> Proteksi Fraud</span>
                </div>
            </div>

            <!-- KANAN : Metode & Form Pembayaran -->
            <div class="card payment-methods">
                <div class="section-title">
                    <i class="fas fa-credit-card"></i>
                    <span>Metode Pembayaran</span>
                </div>

                <!-- Pilihan metode pembayaran -->
                <div class="method-options" id="paymentMethods">
                    <div class="pay-option" data-method="credit">
                        <div class="option-left">
                            <i class="fab fa-cc-visa"></i>
                            <span>Kartu Kredit/Debit</span>
                        </div>
                        <div class="radio-custom"></div>
                    </div>
                    <div class="pay-option" data-method="qris">
                        <div class="option-left">
                            <i class="fas fa-qrcode"></i>
                            <span>QRIS (Scan Cepat)</span>
                        </div>
                        <div class="radio-custom"></div>
                    </div>
                    <div class="pay-option" data-method="bank">
                        <div class="option-left">
                            <i class="fas fa-university"></i>
                            <span>Transfer Bank (Virtual Account)</span>
                        </div>
                        <div class="radio-custom"></div>
                    </div>
                </div>

                <!-- Dinamis Form (akan berubah sesuai pilihan) -->
                <div id="dynamicFormArea">
                    <!-- default form kartu kredit -->
                    <div class="card-form" id="creditForm">
                        <div class="input-group">
                            <label><i class="fas fa-credit-card"></i> Nomor Kartu</label>
                            <input type="text" placeholder="1234 5678 9012 3456" maxlength="19" id="cardNumber">
                        </div>
                        <div class="row-2cols">
                            <div class="input-group">
                                <label><i class="fas fa-calendar-alt"></i> MM/YY</label>
                                <input type="text" placeholder="12/28" id="expiry">
                            </div>
                            <div class="input-group">
                                <label><i class="fas fa-lock"></i> CVV</label>
                                <input type="password" placeholder="123" maxlength="4" id="cvv">
                            </div>
                        </div>
                        <div class="input-group">
                            <label><i class="fas fa-user"></i> Nama Pemilik</label>
                            <input type="text" placeholder="JOHN DOE" id="cardName">
                        </div>
                    </div>
                    <div class="card-form" id="qrisForm" style="display: none;">
                        <div style="background: linear-gradient(145deg, #071126, #0a1022); border-radius: 1.4rem; text-align: center; padding: 1.8rem 1rem;">
                            <i class="fas fa-qrcode" style="font-size: 5rem; color:#00e0ff; margin-bottom: 1rem; display: inline-block;"></i>
                            <p style="color:#b9f2ff; font-weight: 500;">Scan kode QRIS menggunakan aplikasi e-wallet atau mobile banking</p>
                            <div style="background:white; width: 160px; height: 160px; margin: 1.2rem auto; border-radius: 1.5rem; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 30% 20%, #fff, #eef5ff);">
                                <i class="fas fa-qrcode" style="font-size: 5rem; color:#0a2540;"></i>
                            </div>
                            <button type="button" id="mockQrisBtn" style="background: rgba(0,224,255,0.1); border:1px solid #0ea5e9; padding:0.6rem 2rem; border-radius: 2rem; color:#aaf0ff; font-weight:600; margin-top:0.5rem; cursor:pointer;">📱 Buka QR Scanner</button>
                        </div>
                    </div>
                    <div class="card-form" id="bankForm" style="display: none;">
                        <div class="input-group">
                            <label><i class="fas fa-university"></i> Pilih Bank</label>
                            <select style="width:100%; background:#0a0f1c; border:1px solid #2d3b5a; border-radius: 1rem; padding: 0.9rem; color:white; font-size:1rem;">
                                <option>BCA Virtual Account</option>
                                <option>Mandiri Virtual Account</option>
                                <option>BNI Virtual Account</option>
                                <option>BRI Virtual Account</option>
                            </select>
                        </div>
                        <div class="input-group">
                            <label><i class="fas fa-envelope"></i> Email untuk Notifikasi VA</label>
                            <input type="email" placeholder="nama@email.com" id="emailVa">
                        </div>
                        <div style="background: rgba(0,160,255,0.05); border-radius: 1rem; padding: 0.8rem; margin-top: 1rem; border-left: 3px solid #0ea5e9;">
                            <p style="font-size:0.8rem; color:#9cc5ff;">💡 Kode Virtual Account akan dikirim setelah klik Bayar.</p>
                        </div>
                    </div>
                </div>

                <button class="pay-button" id="payNowBtn">
                    <i class="fas fa-bolt"></i> Bayar Sekarang
                    <i class="fas fa-arrow-right"></i>
                </button>
                <div class="badge-secure" style="margin-top: 1rem;">
                    <span><i class="fab fa-cc-visa"></i> Visa Secure</span>
                    <span><i class="fab fa-cc-mastercard"></i> Mastercard ID Check</span>
                </div>
            </div>
        </div>
        <footer>
            © 2025 NeoPay — Gateway pembayaran terenkripsi & realtime
        </footer>
    </div>

    <!-- Toast Notifikasi -->
    <div id="toastMsg" class="toast-notif">
        <i class="fas fa-circle-check" style="color:#10b981;"></i>
        <span id="toastText">Pembayaran berhasil!</span>
    </div>

    <script>
        // Data produk dan total harga (Rp 1.304.000)
        const TOTAL_AMOUNT = 1304000;

        // Elemen pilihan & form
        const payOptions = document.querySelectorAll('.pay-option');
        const creditFormDiv = document.getElementById('creditForm');
        const qrisFormDiv = document.getElementById('qrisForm');
        const bankFormDiv = document.getElementById('bankForm');
        const payBtn = document.getElementById('payNowBtn');

        let selectedMethod = 'credit'; // default

        // Fungsi toggle class selected pada metode
        function setActiveMethod(methodId) {
            payOptions.forEach(opt => {
                const method = opt.getAttribute('data-method');
                if(method === methodId) {
                    opt.classList.add('selected');
                } else {
                    opt.classList.remove('selected');
                }
            });
            // menampilkan form sesuai pilihan
            creditFormDiv.style.display = 'none';
            qrisFormDiv.style.display = 'none';
            bankFormDiv.style.display = 'none';
            if(methodId === 'credit') creditFormDiv.style.display = 'block';
            if(methodId === 'qris') qrisFormDiv.style.display = 'block';
            if(methodId === 'bank') bankFormDiv.style.display = 'block';
            selectedMethod = methodId;
        }

        // Event listener pilihan metode
        payOptions.forEach(opt => {
            opt.addEventListener('click', () => {
                const method = opt.getAttribute('data-method');
                setActiveMethod(method);
            });
        });

        // Set default selected 'credit'
        setActiveMethod('credit');

        // Toast notification
        function showToast(message, isSuccess = true) {
            const toast = document.getElementById('toastMsg');
            const toastTextSpan = document.getElementById('toastText');
            const icon = toast.querySelector('i');
            if(isSuccess) {
                icon.className = 'fas fa-circle-check';
                icon.style.color = '#10b981';
            } else {
                icon.className = 'fas fa-circle-exclamation';
                icon.style.color = '#f97316';
            }
            toastTextSpan.innerText = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        // Fungsi validasi sederhana kartu kredit
        function validateCreditCard() {
            let cardNum = document.getElementById('cardNumber').value.replace(/\s/g, '');
            const expiry = document.getElementById('expiry').value;
            const cvv = document.getElementById('cvv').value;
            const cardName = document.getElementById('cardName').value.trim();
            if(!cardNum || cardNum.length < 15) {
                showToast('❌ Nomor kartu tidak valid (min 16 digit)', false);
                return false;
            }
            if(!expiry.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) {
                showToast('⚠️ Format kadaluwarsa tidak valid (MM/YY)', false);
                return false;
            }
            if(!cvv || cvv.length < 3) {
                showToast('🔒 CVV harus 3-4 digit', false);
                return false;
            }
            if(cardName.length < 3) {
                showToast('👤 Nama pemilik kartu harus diisi', false);
                return false;
            }
            return true;
        }

        function validateBank() {
            const emailVa = document.getElementById('emailVa');
            if(emailVa && emailVa.value.trim() === "") {
                showToast('📧 Masukkan email untuk menerima VA', false);
                return false;
            }
            if(emailVa && !emailVa.value.includes('@')) {
                showToast('Email tidak valid', false);
                return false;
            }
            return true;
        }

        // Fungsi proses pembayaran berdasarkan metode yang dipilih
        function processPayment() {
            if(selectedMethod === 'credit') {
                if(validateCreditCard()) {
                    // simulasi sukses kartu
                    showToast(`✅ Pembayaran sebesar Rp ${TOTAL_AMOUNT.toLocaleString('id-ID')} berhasil! Terima kasih.`);
                    // reset beberapa field opsional
                } else {
                    return;
                }
            }
            else if(selectedMethod === 'qris') {
                // QRIS langsung sukses asal simulasi
                showToast(`📱 Kode QRIS berhasil dipindai! Pembayaran Rp ${TOTAL_AMOUNT.toLocaleString('id-ID')} lunas.`);
            }
            else if(selectedMethod === 'bank') {
                if(validateBank()) {
                    showToast(`🏦 Virtual Account sedang diproses. Kode VA dikirim ke email. Total Rp ${TOTAL_AMOUNT.toLocaleString('id-ID')}`);
                } else {
                    return;
                }
            }

            // efek animasi sedikit
            payBtn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Memproses...';
            payBtn.disabled = true;
            setTimeout(() => {
                payBtn.innerHTML = '<i class="fas fa-bolt"></i> Bayar Sekarang <i class="fas fa-arrow-right"></i>';
                payBtn.disabled = false;
            }, 1500);
        }

        payBtn.addEventListener('click', (e) => {
            e.preventDefault();
            processPayment();
        });

        // Event khusus untuk tombol QRIS (simulasi scan)
        const mockQrisBtn = document.getElementById('mockQrisBtn');
        if(mockQrisBtn) {
            mockQrisBtn.addEventListener('click', () => {
                showToast(`✅ Pembayaran QRIS sukses! Terima kasih telah berbelanja.`, true);
                // optional: juga panggil efek tombol bayar? biar seamless
                payBtn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Memproses...';
                payBtn.disabled = true;
                setTimeout(() => {
                    payBtn.innerHTML = '<i class="fas fa-bolt"></i> Bayar Sekarang <i class="fas fa-arrow-right"></i>';
                    payBtn.disabled = false;
                }, 1200);
            });
        }

        // Format nomor kartu agar lebih rapi (spasi otomatis)
        const cardNumberInput = document.getElementById('cardNumber');
        if(cardNumberInput) {
            cardNumberInput.addEventListener('input', function(e) {
                let value = this.value.replace(/\s/g, '').replace(/\D/g, '');
                if(value.length > 16) value = value.slice(0,16);
                let formatted = '';
                for(let i=0; i<value.length; i++) {
                    if(i>0 && i%4===0) formatted += ' ';
                    formatted += value[i];
                }
                this.value = formatted;
            });
        }

        const expiryInput = document.getElementById('expiry');
        if(expiryInput) {
            expiryInput.addEventListener('input', function(e) {
                let val = this.value.replace(/\D/g, '');
                if(val.length >= 2) {
                    let month = val.slice(0,2);
                    if(parseInt(month) > 12) month = '12';
                    if(val.length >= 3) {
                        this.value = month + '/' + val.slice(2,4);
                    } else {
                        this.value = month;
                    }
                } else {
                    this.value = val;
                }
            });
        }
    </script>
</body>
</html>