document.addEventListener("DOMContentLoaded", () => {

    let cart = [];

    const cartList = document.getElementById("cartList");
    const totalPriceEl = document.getElementById("totalPrice");

    const productSelect = document.getElementById("product");
    const qtyInput = document.getElementById("qty");

    const nameInput = document.getElementById("customerName");
    const addressInput = document.getElementById("customerAddress");
    const noteInput = document.getElementById("customerNote");

    document.getElementById("addItem").addEventListener("click", () => {
        const product = productSelect.value;
        if (!product) return alert("Pilih produk dulu");

        const price = parseInt(productSelect.selectedOptions[0].dataset.price);
        const qty = parseInt(qtyInput.value);

        const existing = cart.find(item => item.product === product);
        if (existing) {
            existing.qty += qty;
        } else {
            cart.push({ product, price, qty });
        }

        renderCart();
    });

    function renderCart() {
        cartList.innerHTML = "";
        let total = 0;

        cart.forEach((item, index) => {
            const subtotal = item.price * item.qty;
            total += subtotal;

            const li = document.createElement("li");
            li.innerHTML = `
                <span>${item.product}</span>
                <input type="number" min="1" value="${item.qty}"
                    onchange="updateQty(${index}, this.value)">
                <span>Rp${subtotal.toLocaleString("id-ID")}</span>
                <button class="remove-btn" onclick="removeItem(${index})">×</button>
            `;
            cartList.appendChild(li);
        });

        totalPriceEl.textContent = `Rp${total.toLocaleString("id-ID")}`;
    }

    function updateQty(index, qty) {
        cart[index].qty = parseInt(qty);
        renderCart();
    }

    function removeItem(index) {
        cart.splice(index, 1);
        renderCart();
    }

    document.getElementById("orderForm").addEventListener("submit", function (e) {
        e.preventDefault();

        if (cart.length === 0) {
            alert("Keranjang masih kosong");
            return;
        }

        let message = `*PESANAN SWEETBITE BAKERY*\n\n`;
        message += `Nama: ${nameInput.value}\n`;
        message += `Alamat: ${addressInput.value}\n`;
        message += `Catatan: ${noteInput.value || "-"}\n\n`;
        message += `*Detail Pesanan:*\n`;

        let total = 0;
        cart.forEach(item => {
            const subtotal = item.price * item.qty;
            total += subtotal;
            message += `- ${item.product} (${item.qty}x) : Rp${subtotal.toLocaleString("id-ID")}\n`;
        });

        message += `\n *Total: Rp${total.toLocaleString("id-ID")}*`;

        const phone = "6281267576948";
        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank");

        // ===== RESET FORM & CART =====
        cart.length = 0;
        cartList.innerHTML = "";
        totalPriceEl.innerText = "Rp0";
        document.getElementById("orderForm").reset();

        // tampilkan popup TERIMAKASIH
        setTimeout(() => {
            document.getElementById("thankYouPopup").classList.add("show");
        }, 500);
    });

    document.getElementById("popupOkBtn").addEventListener("click", closePopup);

    function closePopup() {
        document.getElementById("thankYouPopup").classList.remove("show");
    }

    // BIKIN FUNGSI GLOBAL (ANTI MERAH)
    window.updateQty = updateQty;
    window.removeItem = removeItem;

});
