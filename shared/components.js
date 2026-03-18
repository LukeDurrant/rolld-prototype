// Roll'd Prototype — Shared Alpine.js Components

// Sidebar component
function sidebarComponent() {
  return {
    open: false,
    toggle() { this.open = !this.open; },
    close() { this.open = false; },
  };
}

// Quantity control
function quantityControl(initial = 1) {
  return {
    qty: initial,
    increment() { this.qty++; },
    decrement() { if (this.qty > 1) this.qty--; },
  };
}

// Tab switcher
function tabSwitcher(defaultTab = 'home') {
  return {
    activeTab: defaultTab,
    setTab(tab) { this.activeTab = tab; },
    isActive(tab) { return this.activeTab === tab; },
  };
}

// OTP input handler
function otpInput() {
  return {
    digits: ['', '', '', '', '', ''],
    timer: 30,
    canResend: false,
    init() {
      this.startTimer();
    },
    startTimer() {
      this.timer = 30;
      this.canResend = false;
      const interval = setInterval(() => {
        this.timer--;
        if (this.timer <= 0) {
          clearInterval(interval);
          this.canResend = true;
        }
      }, 1000);
    },
    handleInput(index, event) {
      const value = event.target.value;
      if (value && index < 5) {
        this.$refs[`digit${index + 1}`]?.focus();
      }
    },
    handleKeydown(index, event) {
      if (event.key === 'Backspace' && !this.digits[index] && index > 0) {
        this.$refs[`digit${index - 1}`]?.focus();
      }
    },
    get formattedTimer() {
      const mins = Math.floor(this.timer / 60);
      const secs = this.timer % 60;
      return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    },
  };
}

// Product detail page with modifiers
function productDetail(product) {
  return {
    product: product,
    qty: 1,
    selectedSize: 0,
    selectedAddons: [],
    increment() { this.qty++; },
    decrement() { if (this.qty > 1) this.qty--; },
    toggleAddon(index) {
      const i = this.selectedAddons.indexOf(index);
      if (i === -1) this.selectedAddons.push(index);
      else this.selectedAddons.splice(i, 1);
    },
    isAddonSelected(index) {
      return this.selectedAddons.includes(index);
    },
    get totalPrice() {
      if (!this.product.modifiers) return (this.product.price * this.qty).toFixed(2);
      let base = this.product.price;
      const sizeModifier = this.product.modifiers.find(m => m.type === 'radio');
      if (sizeModifier) base += sizeModifier.options[this.selectedSize].price;
      const addonModifier = this.product.modifiers.find(m => m.type === 'checkbox');
      if (addonModifier) {
        this.selectedAddons.forEach(i => { base += addonModifier.options[i].price; });
      }
      return (base * this.qty).toFixed(2);
    },
  };
}

// Cart component
function cartComponent() {
  return {
    items: JSON.parse(JSON.stringify(CART_ITEMS)),
    requestCutlery: false,
    note: '',
    showNote: false,
    get subtotal() {
      return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },
    get gst() {
      return this.subtotal * 0.1;
    },
    get total() {
      return this.subtotal + this.gst;
    },
    incrementItem(index) { this.items[index].quantity++; },
    decrementItem(index) {
      if (this.items[index].quantity > 1) this.items[index].quantity--;
    },
    removeItem(index) { this.items.splice(index, 1); },
  };
}

// Render the sidebar HTML — call this in each page
function renderSidebar() {
  return `
    <div x-show="open" x-transition.opacity @click="close()" class="sidebar-backdrop" style="display:none;"></div>
    <div :class="open ? 'open' : ''" class="sidebar-drawer">
      <div class="flex justify-between items-center mb-8">
        <span class="text-lg font-bold" style="color: var(--rolld-text);">Menu</span>
        <button @click="close()" class="text-2xl text-gray-400">&times;</button>
      </div>
      <nav class="flex flex-col gap-1">
        <a href="index.html" class="py-3 px-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium">Home</a>
        <a href="home-loggedin.html" class="py-3 px-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium">Home (Logged in)</a>
        <a href="category.html" class="py-3 px-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium">Menu</a>
        <a href="search.html" class="py-3 px-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium">Search</a>
        <a href="product.html" class="py-3 px-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium">Product Detail</a>
        <a href="cart.html" class="py-3 px-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium">Cart</a>
        <a href="signin.html" class="py-3 px-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium">Sign In</a>
        <a href="payment.html" class="py-3 px-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium">Payment</a>
        <a href="order-status.html" class="py-3 px-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium">Order Status</a>
      </nav>
    </div>
  `;
}
