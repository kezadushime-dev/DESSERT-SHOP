type Dessert = { name: string; price: number };
let cart: Dessert[] = [];

const CartItemComponent = (item: Dessert) => {
    return `<div class="cart-item">
                <span>${item.name}</span>
                <strong>$${item.price.toFixed(2)}</strong>
            </div>`;
};

const ModalItemComponent = (item: Dessert) => {
    return `<div class="modal-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>1x @ $${item.price.toFixed(2)}</p>
                </div>
                <span>$${item.price.toFixed(2)}</span>
            </div>`;
};

const render = () => {
    const list = document.getElementById('cart-items-container');
    const count = document.getElementById('cart-count');
    const total = document.getElementById('total-price');

    if (list) {
        list.innerHTML = cart.length > 0 
            ? cart.map(item => CartItemComponent(item)).join('')
            : '<p class="empty-msg">Your added items will appear here</p>';
    }

    if (count) count.textContent = cart.length.toString();
    if (total) {
        const sum = cart.reduce((acc, item) => acc + item.price, 0);
        total.textContent = `$${sum.toFixed(2)}`;
    }
};

document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = (e.target as HTMLElement).closest('.dessert-card');
        if (card) {
            const name = card.getAttribute('data-name') || "";
            const price = Number(card.getAttribute('data-price'));
            cart.push({ name, price });
            render();
        }
    });
});

document.querySelector('.confirm-btn')?.addEventListener('click', () => {
    if (cart.length > 0) {
        const modal = document.getElementById('order-modal');
        const modalContainer = document.getElementById('modal-items-container');
        const modalTotal = document.getElementById('modal-total-price');

        if (modal && modalContainer && modalTotal) {
            modalContainer.innerHTML = cart.map(item => ModalItemComponent(item)).join('');
            const sum = cart.reduce((acc, item) => acc + item.price, 0);
            modalTotal.textContent = `$${sum.toFixed(2)}`;
            modal.style.display = 'flex';
        }
    }
});

document.getElementById('start-new-order')?.addEventListener('click', () => {
    const modal = document.getElementById('order-modal');
    cart = [];
    render();
    if (modal) modal.style.display = 'none';
});