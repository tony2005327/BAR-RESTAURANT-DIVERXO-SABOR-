// 多语言配置
const translations = {
    zh: {
        address: "📍 地址：Calle Trujillo",
        delivery: "🛵 快递咨询：04129429996",
        scan: "扫码",
        all: "全部",
        hot: "热销推荐",
        addToCart: "加入购物车",
        cartTitle: "购物车",
        cartEmpty: "购物车还是空的",
        cartEmptyDesc: "快去选购美味佳肴吧！",
        total: "总计",
        checkout: "填写信息",
        confirmOrder: "确认提交订单",
        cancel: "返回修改购物车",
        deliveryInfo: "配送信息",
        name: "姓名",
        phone: "电话",
        addressLabel: "地址",
        namePlaceholder: "请输入您的姓名",
        phonePlaceholder: "请输入您的手机号",
        addressPlaceholder: "请输入详细地址",
        orderStatus: "烹饪中",
        shopQRCode: "店铺二维码",
        scanTip: "请客人扫描上方二维码进入点餐",
        close: "关闭",
        orderSuccess: "下单成功！",
        shareTitle: "订单提交成功！",
        shareDesc: "请选择发送订单的方式",
        whatsapp: "WhatsApp 发送",
        email: "邮件发送",
        currency: "¥"
    },
    es: {
        address: "📍 Dirección: Calle Trujillo",
        delivery: "🛵 Delivery: 04129429996",
        scan: "Escanear",
        all: "Todo",
        hot: "Recomendados",
        addToCart: "Agregar",
        cartTitle: "Carrito",
        cartEmpty: "El carrito está vacío",
        cartEmptyDesc: "¡Ve a elegir platos deliciosos!",
        total: "Total",
        checkout: "Completar Datos",
        confirmOrder: "Confirmar Pedido",
        cancel: "Volver",
        deliveryInfo: "Datos de Entrega",
        name: "Nombre",
        phone: "Teléfono",
        addressLabel: "Dirección",
        namePlaceholder: "Ingrese su nombre",
        phonePlaceholder: "Ingrese su teléfono",
        addressPlaceholder: "Ingrese su dirección detallada",
        orderStatus: "Preparando",
        shopQRCode: "Código QR",
        scanTip: "Escanee el código QR para ordenar",
        close: "Cerrar",
        orderSuccess: "¡Pedido Exitoso!",
        shareTitle: "¡Pedido Recibido!",
        shareDesc: "Elija cómo enviar su pedido",
        whatsapp: "Enviar por WhatsApp",
        email: "Enviar por Correo",
        currency: "$"
    }
};

// 模拟数据 (双语)
const menuItems = [
    { 
        id: 1, 
        name: "经典牛肉汉堡", name_es: "Hamburguesa Clásica",
        price: 38, 
        category: "主食", category_es: "Platos Fuertes",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60", 
        description: "澳洲安格斯牛肉，搭配新鲜生菜和秘制酱料", description_es: "Carne Angus australiana con lechuga fresca y salsa secreta"
    },
    { 
        id: 2, 
        name: "意大利肉酱面", name_es: "Espagueti a la Boloñesa",
        price: 42, 
        category: "主食", category_es: "Platos Fuertes",
        image: "https://images.unsplash.com/photo-1626844131082-256783844137?w=500&auto=format&fit=crop&q=60", 
        description: "慢炖番茄肉酱，撒上帕尔马干酪", description_es: "Salsa boloñesa cocida a fuego lento con queso parmesano"
    },
    { 
        id: 3, 
        name: "凯撒沙拉", name_es: "Ensalada César",
        price: 28, 
        category: "轻食", category_es: "Ligero",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&auto=format&fit=crop&q=60", 
        description: "新鲜罗马生菜，香脆面包丁，经典凯撒酱", description_es: "Lechuga romana fresca, crutones y aderezo César clásico"
    },
    { 
        id: 4, 
        name: "香脆炸鸡翅", name_es: "Alitas de Pollo Crujientes",
        price: 32, 
        category: "小吃", category_es: "Aperitivos",
        image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500&auto=format&fit=crop&q=60", 
        description: "外酥里嫩，搭配蜂蜜芥末酱", description_es: "Crujientes por fuera, tiernas por dentro, con salsa de miel y mostaza"
    },
    { 
        id: 5, 
        name: "美式黑咖啡", name_es: "Café Americano",
        price: 18, 
        category: "饮品", category_es: "Bebidas",
        image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=500&auto=format&fit=crop&q=60", 
        description: "精选阿拉比卡豆，香气浓郁", description_es: "Granos de Arábica seleccionados, aroma rico"
    },
    { 
        id: 6, 
        name: "鲜榨橙汁", name_es: "Jugo de Naranja Natural",
        price: 22, 
        category: "饮品", category_es: "Bebidas",
        image: "https://images.unsplash.com/photo-1614735241165-6756e1df61ab?w=500&auto=format&fit=crop&q=60", 
        description: "100% 鲜榨，不加糖不加水", description_es: "100% exprimido, sin azúcar ni agua añadida"
    },
    { 
        id: 7, 
        name: "草莓芝士蛋糕", name_es: "Cheesecake de Fresa",
        price: 35, 
        category: "甜点", category_es: "Postres",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&auto=format&fit=crop&q=60", 
        description: "浓郁芝士，搭配新鲜草莓酱", description_es: "Queso rico con salsa de fresa fresca"
    },
    { 
        id: 8, 
        name: "松露薯条", name_es: "Papas Fritas con Trufa",
        price: 25, 
        category: "小吃", category_es: "Aperitivos",
        image: "https://images.unsplash.com/photo-1573080496987-a199f8cd75c5?w=500&auto=format&fit=crop&q=60", 
        description: "金黄酥脆，散发诱人松露香气", description_es: "Doradas y crujientes con aroma a trufa"
    },
    {
        id: 9,
        name: "可口可乐 (罐装 355ml)", name_es: "Coca-Cola (Lata 355ml)",
        price: 12,
        category: "饮品", category_es: "Bebidas",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop&q=60",
        description: "经典口味，冰爽怡人 (355ml)", description_es: "Sabor clásico, refrescante (355ml)"
    },
    {
        id: 10,
        name: "可口可乐 (瓶装 355ml)", name_es: "Coca-Cola (Botella 355ml)",
        price: 14,
        category: "饮品", category_es: "Bebidas",
        image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500&auto=format&fit=crop&q=60",
        description: "便携瓶装，随时畅饮 (355ml)", description_es: "Botella portátil, disfruta en cualquier momento (355ml)"
    },
    {
        id: 11,
        name: "可口可乐 (1L)", name_es: "Coca-Cola (1 Litro)",
        price: 20,
        category: "饮品", category_es: "Bebidas",
        image: "https://images.unsplash.com/photo-1596803244618-8dca96c1d95a?w=500&auto=format&fit=crop&q=60",
        description: "分享装，聚会首选 (1L)", description_es: "Para compartir, ideal para fiestas (1L)"
    },
    {
        id: 12,
        name: "可口可乐 (1.5L)", name_es: "Coca-Cola (1.5 Litros)",
        price: 24,
        category: "饮品", category_es: "Bebidas",
        image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500&auto=format&fit=crop&q=60",
        description: "家庭装，更多快乐 (1.5L)", description_es: "Tamaño familiar, más felicidad (1.5L)"
    },
    {
        id: 13,
        name: "可口可乐 (2L)", name_es: "Coca-Cola (2 Litros)",
        price: 28,
        category: "饮品", category_es: "Bebidas",
        image: "https://images.unsplash.com/photo-1567103472667-6898f3a79cf2?w=500&auto=format&fit=crop&q=60",
        description: "超大容量，畅爽到底 (2L)", description_es: "Gran capacidad, refrescante hasta el final (2L)"
    },
];

// 状态管理
let state = {
    cart: [],
    currentCategory: "all",
    orders: JSON.parse(localStorage.getItem('restaurant_orders') || '[]'),
    lang: localStorage.getItem('restaurant_lang') || 'zh'
};

// 获取当前语言文本
function t(key) {
    return translations[state.lang][key] || key;
}

// 获取当前货币符号
function getCurrency() {
    return translations[state.lang].currency;
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    updateLanguageUI();
    renderCategories();
    renderMenu();
    updateCartUI();
});

// 切换语言
function toggleLanguage() {
    state.lang = state.lang === 'zh' ? 'es' : 'zh';
    localStorage.setItem('restaurant_lang', state.lang);
    
    // 更新所有静态文本
    updateLanguageUI();
    // 重新渲染组件
    renderCategories();
    renderMenu();
    updateCartUI();
}

// 更新界面静态文本
function updateLanguageUI() {
    // 查找所有带有 data-i18n 属性的元素
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[state.lang][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[state.lang][key];
            } else {
                el.textContent = translations[state.lang][key];
            }
        }
    });
    
    // 更新语言按钮文字
    const langBtn = document.getElementById('lang-btn');
    if (langBtn) {
        langBtn.textContent = state.lang === 'zh' ? 'Español' : '中文';
    }
}

// 渲染分类
function renderCategories() {
    const container = document.getElementById('category-list');
    
    // 获取唯一分类
    const uniqueCategories = [...new Set(menuItems.map(item => item.category))];
    
    let html = `
        <button 
            onclick="setCategory('all')"
            class="${state.currentCategory === 'all' ? 'bg-china-red text-white' : 'bg-white text-gray-600 hover:bg-gray-100'} px-4 py-2 rounded-full whitespace-nowrap transition shadow-sm font-medium font-serif"
        >
            ${t('all')}
        </button>
    `;
    
    uniqueCategories.forEach(cat => {
        // 找到对应分类的第一个项目来获取西班牙语分类名
        const item = menuItems.find(i => i.category === cat);
        const catDisplay = state.lang === 'zh' ? cat : item.category_es;
        
        html += `
            <button 
                onclick="setCategory('${cat}')"
                class="${state.currentCategory === cat ? 'bg-china-red text-white' : 'bg-white text-gray-600 hover:bg-gray-100'} px-4 py-2 rounded-full whitespace-nowrap transition shadow-sm font-medium font-serif"
            >
                ${catDisplay}
            </button>
        `;
    });
    
    container.innerHTML = html;
}

// 切换分类
function setCategory(cat) {
    state.currentCategory = cat;
    renderCategories();
    renderMenu();
}

// 渲染菜单
function renderMenu() {
    const container = document.getElementById('menu-grid');
    const filteredItems = state.currentCategory === "all" 
        ? menuItems 
        : menuItems.filter(item => item.category === state.currentCategory);

    container.innerHTML = filteredItems.map(item => {
        const name = state.lang === 'zh' ? item.name : item.name_es;
        const description = state.lang === 'zh' ? item.description : item.description_es;
        const currency = getCurrency();
        
        return `
        <div class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition flex flex-col h-full group">
            <div class="relative overflow-hidden h-48">
                <img src="${item.image}" alt="${name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
            </div>
            <div class="p-4 flex flex-col flex-1">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-lg font-bold text-gray-800 font-serif">${name}</h3>
                    <span class="text-china-red font-bold text-lg">${currency}${item.price}</span>
                </div>
                <p class="text-gray-500 text-sm mb-4 flex-1">${description}</p>
                <button onclick="addToCart(${item.id})" class="w-full bg-red-50 text-china-red border border-red-100 py-2 rounded-lg font-medium hover:bg-china-red hover:text-white transition flex items-center justify-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    ${t('addToCart')}
                </button>
            </div>
        </div>
    `}).join('');
}

// 添加到购物车
function addToCart(id) {
    const item = menuItems.find(i => i.id === id);
    const existing = state.cart.find(i => i.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        state.cart.push({ ...item, quantity: 1 });
    }

    updateCartUI();
    const name = state.lang === 'zh' ? item.name : item.name_es;
    showToast(`${t('addToCart')}: ${name}`);
}

// 更新购物车 UI
function updateCartUI() {
    const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const currency = getCurrency();

    document.getElementById('cart-count').textContent = count;
    document.getElementById('cart-total').textContent = total.toFixed(2);
    
    // 渲染购物车列表
    const cartItemsContainer = document.getElementById('cart-items');
    if (state.cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <p>${t('cartEmpty')}</p>
                <p class="text-sm mt-2">${t('cartEmptyDesc')}</p>
            </div>
        `;
        document.getElementById('checkout-btn').disabled = true;
    } else {
        cartItemsContainer.innerHTML = state.cart.map(item => {
            const name = state.lang === 'zh' ? item.name : item.name_es;
            return `
            <div class="flex items-center gap-4 mb-4 bg-white p-2 rounded-lg border border-gray-100 shadow-sm">
                <img src="${item.image}" class="w-16 h-16 rounded-md object-cover">
                <div class="flex-1">
                    <h4 class="font-bold text-gray-800 font-serif">${name}</h4>
                    <p class="text-china-red text-sm font-bold">${currency}${item.price}</p>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="updateQuantity(${item.id}, -1)" class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600">-</button>
                    <span class="w-8 text-center font-bold">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" class="w-8 h-8 rounded-full bg-china-red text-white hover:bg-red-800 flex items-center justify-center">+</button>
                </div>
            </div>
        `}).join('');
        document.getElementById('checkout-btn').disabled = false;
    }
    
    // 更新购物车内按钮文字
    document.getElementById('checkout-btn').textContent = t('checkout');
    document.getElementById('confirm-order-btn').textContent = t('confirmOrder');
    document.getElementById('cancel-checkout-btn').textContent = t('cancel');
}

// 更新数量
function updateQuantity(id, change) {
    const itemIndex = state.cart.findIndex(i => i.id === id);
    if (itemIndex === -1) return;

    const item = state.cart[itemIndex];
    item.quantity += change;

    if (item.quantity <= 0) {
        state.cart.splice(itemIndex, 1);
    }

    updateCartUI();
}

// 切换购物车显示
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    const content = document.getElementById('cart-content');
    
    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        // Small delay to allow transition
        setTimeout(() => {
            content.classList.remove('translate-x-full');
        }, 10);
    } else {
        content.classList.add('translate-x-full');
        setTimeout(() => {
            modal.classList.add('hidden');
            // 重置购物车视图（如果之前在结账页面）
            cancelCheckout();
        }, 300);
    }
}

// 切换二维码显示
function toggleQRCode() {
    const modal = document.getElementById('qrcode-modal');
    const container = document.getElementById('qrcode');
    
    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        // 生成二维码
        container.innerHTML = ''; // 清空旧的
        
        try {
            new QRCode(container, {
                text: window.location.href,
                width: 256, // 增大尺寸
                height: 256,
                colorDark : "#C8102E",
                colorLight : "#FDFBF7",
                correctLevel : QRCode.CorrectLevel.M // 降低纠错级别以简化图案
            });
        } catch (e) {
            console.error("QRCode generation failed:", e);
            container.innerHTML = '<p class="text-red-500">二维码生成失败，请检查网络连接是否正常（需要加载外部库）。</p>';
        }
        
        // 显示当前URL
        document.getElementById('current-url').textContent = window.location.href;
        
        // 检查是否为本地文件
        const isLocal = window.location.protocol === 'file:';
        const warningEl = document.getElementById('local-file-warning');
        
        if (isLocal) {
            if (!warningEl) {
                const warningHtml = `
                    <div id="local-file-warning" class="mt-4 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 text-left text-sm">
                        <p class="font-bold">⚠️ 注意：本地运行模式</p>
                        <p>您当前直接打开了文件（file:// 协议）。</p>
                        <p class="mt-1">手机扫描此二维码<strong>无法打开网页</strong>，因为手机无法访问您电脑上的本地文件。</p>
                        <p class="mt-2 font-bold">如何修复？</p>
                        <ul class="list-disc ml-4 mt-1">
                            <li>请将网站文件上传到服务器（如 Netlify, GitHub Pages 等）。</li>
                            <li>部署后，使用生成的线上链接（如 https://your-site.netlify.app）访问，此时生成的二维码即可正常扫描。</li>
                        </ul>
                    </div>
                `;
                document.getElementById('qrcode-modal').querySelector('.bg-white').insertAdjacentHTML('beforeend', warningHtml);
            } else {
                warningEl.classList.remove('hidden');
            }
        } else {
            if (warningEl) warningEl.classList.add('hidden');
        }
        
    } else {
        modal.classList.add('hidden');
    }
}

// 处理去结算按钮点击
function handleCheckoutButton() {
    // 隐藏购物车列表
    document.getElementById('cart-items').classList.add('hidden');
    // 显示表单
    document.getElementById('checkout-form').classList.remove('hidden');
    
    // 切换按钮
    document.getElementById('checkout-btn').classList.add('hidden');
    document.getElementById('confirm-order-btn').classList.remove('hidden');
    document.getElementById('cancel-checkout-btn').classList.remove('hidden');
}

// 取消结算，返回购物车
function cancelCheckout() {
    // 显示购物车列表
    document.getElementById('cart-items').classList.remove('hidden');
    // 隐藏表单
    document.getElementById('checkout-form').classList.add('hidden');
    
    // 切换按钮
    document.getElementById('checkout-btn').classList.remove('hidden');
    document.getElementById('confirm-order-btn').classList.add('hidden');
    document.getElementById('cancel-checkout-btn').classList.add('hidden');
}

// 验证并下单
function placeOrder() {
    if (state.cart.length === 0) return;

    // 获取并验证用户信息
    const name = document.getElementById('customer-name').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const address = document.getElementById('customer-address').value.trim();

    if (!name || !phone || !address) {
        showToast('请填写完整的配送信息'); 
        return;
    }

    const order = {
        id: Date.now(),
        items: [...state.cart],
        total: state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
        customer: { name, phone, address },
        date: new Date().toLocaleString(),
        status: t('orderStatus'),
        currency: getCurrency()
    };

    state.orders.unshift(order);
    localStorage.setItem('restaurant_orders', JSON.stringify(state.orders));
    
    state.cart = [];
    updateCartUI();
    toggleCart();
    
    showToast(t('orderSuccess'));
    
    // 显示发送选项
    showShareOptions(order);
}

// 显示分享选项（模拟发送）
function showShareOptions(order) {
    const currency = order.currency || "¥";
    // 构建订单文本
    const orderText = `
${t('shareTitle')} (${order.id})
----------------
${t('name')}: ${order.customer.name}
${t('phone')}: ${order.customer.phone}
${t('addressLabel')}: ${order.customer.address}
----------------
${order.items.map(i => {
    const name = state.lang === 'zh' ? i.name : (i.name_es || i.name);
    return `${name} x${i.quantity} (${currency}${i.price*i.quantity})`;
}).join('\n')}
----------------
${t('total')}: ${currency}${order.total.toFixed(2)}
    `.trim();

    const encodedText = encodeURIComponent(orderText);
    
    // 这里可以配置餐厅的电话和邮箱
    const restaurantPhone = ""; // 留空则让用户选择联系人
    const restaurantEmail = "order@restaurant.com";

    // 创建一个临时的模态框来展示发送选项
    const shareModalHtml = `
        <div id="share-modal" class="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4">
            <div class="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm">
                <div class="text-center mb-6">
                    <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800">${t('shareTitle')}</h3>
                    <p class="text-gray-500 mt-2">${t('shareDesc')}</p>
                </div>
                
                <div class="space-y-3">
                    <a href="https://wa.me/${restaurantPhone}?text=${encodedText}" target="_blank" class="block w-full bg-[#25D366] text-white text-center py-3 rounded-lg font-bold hover:opacity-90 transition flex items-center justify-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                          <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                        </svg>
                        ${t('whatsapp')}
                    </a>
                    <a href="mailto:${restaurantEmail}?subject=Order%20${order.id}&body=${encodedText}" class="block w-full bg-blue-600 text-white text-center py-3 rounded-lg font-bold hover:bg-blue-700 transition flex items-center justify-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        ${t('email')}
                    </a>
                    <button onclick="closeShareModal()" class="block w-full bg-gray-100 text-gray-600 text-center py-3 rounded-lg font-medium hover:bg-gray-200 transition">
                        ${t('close')}
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', shareModalHtml);
}

// 关闭分享模态框
function closeShareModal() {
    const modal = document.getElementById('share-modal');
    if (modal) {
        modal.remove();
    }
}

// Toast 提示
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translate(-50%, 0)';
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translate(-50%, 20px)';
    }, 3000);
}