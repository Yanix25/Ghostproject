// =========================
// Categories
// =========================
const categories = [
    { category_id: 1, name: "Test Category", description: "Category used for test products" },
    { category_id: 2, name: "Electronics", description: "Test rani ha" }
  ];
  
  // =========================
  // Login Logs
  // =========================
  const login_logs = [
    { id: 1, user_id: 2, username: "hmm", ip: "::1", success: 1, created_at: "2025-10-24 01:38:48" },
    { id: 2, user_id: 2, username: "hmm", ip: "::1", success: 0, created_at: "2025-10-24 01:38:56" },
    { id: 3, user_id: 2, username: "hmm", ip: "::1", success: 1, created_at: "2025-10-24 01:39:04" },
    { id: 4, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 01:39:22" },
    { id: 5, user_id: 2, username: "hmm", ip: "::1", success: 1, created_at: "2025-10-24 01:39:55" },
    { id: 6, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 01:40:47" },
    { id: 7, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 01:42:00" },
    { id: 8, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 01:43:34" },
    { id: 9, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 01:44:49" },
    { id: 10, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 01:47:26" },
    { id: 11, user_id: 2, username: "hmm", ip: "::1", success: 1, created_at: "2025-10-24 01:47:35" },
    { id: 12, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 01:50:39" },
    { id: 13, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 01:53:09" },
    { id: 14, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 01:53:29" },
    { id: 15, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 01:55:34" },
    { id: 16, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 02:29:08" },
    { id: 17, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 04:03:51" },
    { id: 18, user_id: 3, username: "test3", ip: "::1", success: 1, created_at: "2025-10-24 04:06:22" },
    { id: 19, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 04:08:54" },
    { id: 20, user_id: 2, username: "hmm", ip: "::1", success: 1, created_at: "2025-10-24 04:27:14" },
    { id: 21, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 04:38:31" },
    { id: 22, user_id: 4, username: "kaupat", ip: "::1", success: 1, created_at: "2025-10-24 05:13:51" },
    { id: 23, user_id: 5, username: "parasavid", ip: "::1", success: 1, created_at: "2025-10-24 05:16:24" },
    { id: 24, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 05:17:14" },
    { id: 25, user_id: 2, username: "hmm", ip: "::1", success: 1, created_at: "2025-10-24 08:13:46" },
    { id: 26, user_id: 1, username: "heko", ip: "::1", success: 1, created_at: "2025-10-24 08:14:16" }
  ];
  
  // =========================
  // Orders
  // =========================
  const orders = [
    { order_id: 1, user_id: null, order_date: "2025-10-23 10:20:44", status: "paid", total_amount: 5499.89, shipping_address: "house 19 Alco Homes Compound, Villarin Street, Zone 8, Carmen." },
    { order_id: 2, user_id: 2, order_date: "2025-10-24 00:11:54", status: "delivered", total_amount: 499.99, shipping_address: "wewewew" },
    { order_id: 3, user_id: 1, order_date: "2025-10-24 03:25:14", status: "delivered", total_amount: 299.00, shipping_address: "wewew" },
    { order_id: 4, user_id: 2, order_date: "2025-10-24 04:27:31", status: "", total_amount: 123.00, shipping_address: "qwewqeqweqweqw" },
    { order_id: 5, user_id: 2, order_date: "2025-10-24 04:31:29", status: "shipped", total_amount: 489.00, shipping_address: "to pagatpat" },
    { order_id: 6, user_id: 4, order_date: "2025-10-24 05:14:20", status: "paid", total_amount: 568.00, shipping_address: "sa among balay lang boss!" },
    { order_id: 7, user_id: 5, order_date: "2025-10-24 05:17:00", status: "delivered", total_amount: 975.00, shipping_address: "ilang francis lang boss!" },
    { order_id: 8, user_id: 2, order_date: "2025-10-24 08:14:00", status: "paid", total_amount: 123.00, shipping_address: "qweqdas12312" }
  ];
  
  // =========================
  // Order Items
  // =========================
  const order_items = [
    { order_item_id: 1, order_id: 1, product_id: 1, quantity: 11, price: 499.99 },
    { order_item_id: 2, order_id: 2, product_id: 1, quantity: 1, price: 499.99 },
    { order_item_id: 3, order_id: 3, product_id: 1, quantity: 1, price: 299.00 },
    { order_item_id: 4, order_id: 4, product_id: null, quantity: 1, price: 123.00 },
    { order_item_id: 5, order_id: 5, product_id: 1, quantity: 1, price: 299.00 },
    { order_item_id: 6, order_id: 5, product_id: null, quantity: 1, price: 67.00 },
    { order_item_id: 7, order_id: 5, product_id: null, quantity: 1, price: 123.00 },
    { order_item_id: 8, order_id: 6, product_id: 1, quantity: 1, price: 299.00 },
    { order_item_id: 9, order_id: 6, product_id: 5, quantity: 3, price: 67.00 },
    { order_item_id: 10, order_id: 6, product_id: 6, quantity: 1, price: 68.00 },
    { order_item_id: 11, order_id: 7, product_id: 1, quantity: 1, price: 299.00 },
    { order_item_id: 12, order_id: 7, product_id: 5, quantity: 4, price: 67.00 },
    { order_item_id: 13, order_id: 7, product_id: 6, quantity: 6, price: 68.00 },
    { order_item_id: 14, order_id: 8, product_id: 8, quantity: 1, price: 123.00 }
  ];
  
  // =========================
  // Payments
  // =========================
  const payments = [
    { payment_id: 1, order_id: 1, amount: 5499.89, payment_method: "guest_pay", payment_date: "2025-10-23 10:20:44", status: "success" },
    { payment_id: 2, order_id: 2, amount: 499.99, payment_method: "guest_pay", payment_date: "2025-10-24 00:11:54", status: "success" },
    { payment_id: 3, order_id: 3, amount: 299.00, payment_method: "guest_pay", payment_date: "2025-10-24 03:25:14", status: "success" },
    { payment_id: 4, order_id: 4, amount: 123.00, payment_method: "guest_pay", payment_date: "2025-10-24 04:27:31", status: "success" },
    { payment_id: 5, order_id: 5, amount: 489.00, payment_method: "guest_pay", payment_date: "2025-10-24 04:31:29", status: "success" },
    { payment_id: 6, order_id: 6, amount: 568.00, payment_method: "guest_pay", payment_date: "2025-10-24 05:14:20", status: "success" },
    { payment_id: 7, order_id: 7, amount: 975.00, payment_method: "guest_pay", payment_date: "2025-10-24 05:17:00", status: "success" },
    { payment_id: 8, order_id: 8, amount: 123.00, payment_method: "guest_pay", payment_date: "2025-10-24 08:14:00", status: "success" }
  ];
  
  // =========================
  // Products
  // =========================
  const products = [
    { product_id: 1, name: "test product", description: "yawaaaaaa", price: 299.00, stock: 96, category_id: 1, image: "holdlaugh.jpeg", is_archived: 0 },
    { product_id: 5, name: "Mike", description: "Just dont do it!", price: 67.00, stock: 60, category_id: 1, image: "p_68fa92e7099538.38392377.jpeg", is_archived: 0 },
    { product_id: 6, name: "jorban", description: "Goated", price: 68.00, stock: 61, category_id: 1, image: "p_68fa92fc9a7aa0.86067475.jpeg", is_archived: 0 },
    { product_id: 8, name: "qeqe", description: "qweqweqw", price: 123.00, stock: 0, category_id: 1, image: "p_68fabdf18ef507.01294799.jpg", is_archived: 0 }
  ];
  
  // =========================
  // Users
  // =========================
  const users = [
    { user_id: 1, username: "heko", email: "heko123@gmail.com", password_hash: "$2y$10$0fU30iIBBF2QEaNCXBiUVuyc/1mYm2Am2R9wA4jpncfsTaanbVdRe", role: "admin", date_joined: "2025-10-23 23:56:39" },
    { user_id: 2, username: "hmm", email: "hmm@gmail.com", password_hash: "$2y$10$uNz5lzk8EF4XS.coo.UAOuYFsXYEk4kDzXs9P2Iqm7zJhQa7ZUTlq", role: "customer", date_joined: "2025-10-24 00:11:31" },
    { user_id: 3, username: "test3", email: "test3@gmail.com", password_hash: "$2y$10$aB859AcQpuvbCplS//UfSOLCqTmUZhqNNbg2GhraQ77iNAKbOxMT2", role: "customer", date_joined: "2025-10-24 04:06:03" },
    { user_id: 4, username: "kaupat", email: "kaupat@gmail.com", password_hash: "$2y$10$TvrqDJRY2KGnpsWRVb9JZelrqXZg6E3o0PPjwDpOXA/Tr.QWhs3/6", role: "customer", date_joined: "2025-10-24 05:13:42" },
    { user_id: 5, username: "parasavid", email: "parasavid123@gmail.com", password_hash: "$2y$10$2czZOSoaOrnLVzeYKG.R1OCV3iOGwSImkmuwTQFY6TW5gYuC3brMy", role: "customer", date_joined: "2025-10-24 05:16:13" }
  ];
  