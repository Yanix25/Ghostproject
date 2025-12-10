// cart.js
const Cart = {
    items: {}, // { productId: quantity }
  
    // Load from localStorage on start
    load() {
      const saved = localStorage.getItem("cart");
      this.items = saved ? JSON.parse(saved) : {};
    },
  
    // Save to localStorage
    save() {
      localStorage.setItem("cart", JSON.stringify(this.items));
    },
  
    // Add or increase quantity
    add(productId, qty = 1) {
      productId = Number(productId);
      qty = Number(qty);
  
      if (productId <= 0 || qty <= 0) return;
  
      if (!this.items[productId]) {
        this.items[productId] = qty;
      } else {
        this.items[productId] += qty;
      }
      this.save();
    },
  
    // update a single quantity
    update(productId, qty) {
      productId = Number(productId);
      qty = Number(qty);
  
      if (productId <= 0) return;
  
      if (qty > 0) {
        this.items[productId] = qty;
      } else {
        delete this.items[productId];
      }
      this.save();
    },
  
    // update all quantities 
    updateAll(qtyObj) {
      for (let id in qtyObj) {
        let productId = Number(id);
        let qty = Number(qtyObj[id]);
  
        if (qty > 0) {
          this.items[productId] = qty;
        } else {
          delete this.items[productId];
        }
      }
      this.save();
    },
  
    // remove a product
    remove(productId) {
      productId = Number(productId);
      if (this.items[productId]) {
        delete this.items[productId];
        this.save();
      }
    },
  
    // Clear cart
    clear() {
      this.items = {};
      this.save();
    },
  
    // return total cart items
    count() {
      return Object.values(this.items).reduce((sum, qty) => sum + qty, 0);
    },
  
    // subtotal
    subtotal(products) {
      let total = 0;
      for (let id in this.items) {
        const qty = this.items[id];
        const product = products[id]; // expect {price: number}
        if (product) {
          total += product.price * qty;
        }
      }
      return total;
    },
  
    // Convert to an array useful for UI
    getItems(productList) {
      return Object.keys(this.items).map(id => {
        const product = productList[id];
        return {
          id: Number(id),
          qty: this.items[id],
          name: product?.name,
          price: product?.price,
          image: product?.image,
          lineTotal: product ? product.price * this.items[id] : 0
        };
      });
    }
  };
  
  // Initialize cart on load
  Cart.load();
  