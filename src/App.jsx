import React from 'react'

        // ============================================
        // UTILITY: normalizza percorsi immagini
        // Converte percorsi Windows assoluti in relativi
        // ============================================
        function normalizePath(p) {
            if (!p) return p;
            // Converti backslash in slash
            let s = p.replace(/\\/g, '/');
            // Rimuovi prefisso assoluto Windows fino alla cartella progetto
            // Es: C:/Users/fmx/Desktop/ecommerce-react/products/... → products/...
            const projMatch = s.match(/[A-Za-z]:\/.*?ecommerce[^/]*\/(.*)/i);
            if (projMatch) return projMatch[1];
            // Fallback: estrai dalla prima occorrenza di "products/"
            const prodMatch = s.match(/(products\/.+)/i);
            if (prodMatch) return prodMatch[1];
            // Se inizia con lettera di unità senza pattern noto, restituisci convertito
            return s;
        }

        // ============================================
        // DATI PRODOTTI
        // ============================================
        const products = [
            {
                id: 1,
                name: "Centralina ABS Tenere 700",
                description: "Centralina ABS stampata in 3D per Yamaha Tenere 700",
                price: 110,
                oldPrice: null,
                image: "products/centralina-abs-t700/images/centralina-abs.png",
                rating: 5,
                badge: "Best Seller",
                gallery: [
                    "products/centralina-abs-t700/images/centralina-abs.png"
                ],
                longDescription: "Centralina ABS di ricambio progettata e stampata in 3D con materiali di alta qualità per la Yamaha Ténéré 700. Questo componente è stato ingegnerizzato per garantire un funzionamento affidabile del sistema antibloccaggio freni, anche nelle condizioni off-road più impegnative. Realizzata in materiale tecnico resistente alle vibrazioni, alle alte temperature e agli agenti atmosferici. Ogni pezzo viene testato singolarmente prima della spedizione per assicurare la massima qualità.",
                specs: [
                    { label: "Materiale", value: "PETG rinforzato fibra di carbonio" },
                    { label: "Processo", value: "Stampa 3D FDM ad alta precisione" },
                    { label: "Tolleranza", value: "±0.1mm" },
                    { label: "Resistenza termica", value: "Fino a 120°C" },
                    { label: "Peso", value: "185g" },
                    { label: "Colore", value: "Nero opaco" },
                    { label: "Garanzia", value: "12 mesi" },
                    { label: "Tempo di produzione", value: "3-5 giorni lavorativi" }
                ],
                compatibility: [
                    "Yamaha Ténéré 700 (2019-2026)",
                    "Yamaha Ténéré 700 Rally (2020-2026)",
                    "Yamaha Ténéré 700 World Raid (2022-2026)",
                    "Yamaha Ténéré 700 Extreme (2023-2026)"
                ],
                manuals: [
                    { name: "Guida all'installazione", filename: "guida-installazione-abs-t700.pdf", size: "2.4 MB" },
                    { name: "Scheda tecnica materiale", filename: "scheda-tecnica-petg-cf.pdf", size: "1.1 MB" },
                    { name: "Schema elettrico ABS", filename: "schema-elettrico-abs.pdf", size: "850 KB" }
                ],
                sku: "AIT-T700-ABS-001",
                category: "Tenere 700",
                tags: ["ABS", "Tenere 700", "Stampa 3D", "Ricambio", "Off-road"],
                shipping: "Costi e tempi di spedizione concordati in chat dopo l'invio dell'ordine.",
                returns: "Reso gratuito entro 14 giorni dalla consegna se il prodotto non è stato installato."
            },
            {
                id: 2,
                name: "Deflettore Aria Tenere 700",
                description: "Deflettore aria stampato in 3D per Yamaha Tenere 700, migliora il comfort di marcia",
                price: 85,
                oldPrice: null,
                image: "products/deflettore-aria-t700/images/deflettore.jpg",
                rating: 5,
                badge: "New",
                gallery: [
                    "products/deflettore-aria-t700/images/deflettore.jpg",
                    "products/deflettore-aria-t700/images/moto.jpg",
                    "products/deflettore-aria-t700/images/dettaglio.jpg"
                ],
                longDescription: "Deflettore aria progettato su misura per la Yamaha Ténéré 700, realizzato tramite stampa 3D in materiale tecnico ad alta resistenza. Questo accessorio migliora sensibilmente il comfort di marcia deviando il flusso d'aria dal busto e dalle mani del pilota, riducendo la fatica durante i lunghi viaggi. Il design è stato ottimizzato attraverso test aerodinamici per garantire la massima efficacia senza compromettere l'estetica della moto. Installazione semplice e rapida, senza necessità di modifiche al telaio.",
                specs: [
                    { label: "Materiale", value: "ASA resistente ai raggi UV" },
                    { label: "Processo", value: "Stampa 3D FDM ad alta precisione" },
                    { label: "Tolleranza", value: "±0.15mm" },
                    { label: "Resistenza termica", value: "Fino a 100°C" },
                    { label: "Resistenza UV", value: "Alta — no ingiallimento" },
                    { label: "Peso", value: "120g" },
                    { label: "Colore", value: "Nero opaco" },
                    { label: "Garanzia", value: "12 mesi" },
                    { label: "Tempo di produzione", value: "3-5 giorni lavorativi" }
                ],
                compatibility: [
                    "Yamaha Ténéré 700 (2019-2026)",
                    "Yamaha Ténéré 700 Rally (2020-2026)",
                    "Yamaha Ténéré 700 World Raid (2022-2026)",
                    "Yamaha Ténéré 700 Extreme (2023-2026)"
                ],
                manuals: [
                    { name: "Guida al montaggio", filename: "guida-montaggio-deflettore-t700.pdf", size: "1.8 MB" },
                    { name: "Scheda tecnica ASA", filename: "scheda-tecnica-asa.pdf", size: "900 KB" }
                ],
                sku: "AIT-T700-DEF-001",
                category: "Tenere 700",
                tags: ["Deflettore", "Tenere 700", "Stampa 3D", "Accessorio", "Comfort", "Aerodinamica"],
                shipping: "Costi e tempi di spedizione concordati in chat dopo l'invio dell'ordine.",
                returns: "Reso gratuito entro 14 giorni dalla consegna se il prodotto non è stato installato."
            },
            {
                id: 3,
                name: "Copri-pignone Tenere 700",
                description: "Copri-pignone stampato in 3D per Yamaha Tenere 700, protezione ottimale della catena",
                price: 45,
                oldPrice: null,
                image: "products/copri-pignone-t700/images/copri-pignone-1.jpg",
                rating: 5,
                badge: "New",
                gallery: [
                    "products/copri-pignone-t700/images/copri-pignone-1.jpg",
                    "products/copri-pignone-t700/images/copri-pignone-2.jpg"
                ],
                longDescription: "Copri-pignone di ricambio stampato in 3D su misura per la Yamaha Ténéré 700. Questo componente protegge il pignone di trasmissione e la catena da detriti, fango e acqua durante l'utilizzo off-road. Realizzato in materiale tecnico resistente agli urti e alle abrasioni, mantiene la forma originale garantendo la massima compatibilità con i componenti di serie. Il design riproduce fedelmente quello originale con tolleranze strette per un'installazione precisa e rapida, senza necessità di modifiche.",
                specs: [
                    { label: "Materiale", value: "PETG-CF (rinforzato fibra di carbonio)" },
                    { label: "Processo", value: "Stampa 3D FDM ad alta precisione" },
                    { label: "Tolleranza", value: "±0.1mm" },
                    { label: "Resistenza termica", value: "Fino a 120°C" },
                    { label: "Resistenza agli urti", value: "Alta" },
                    { label: "Peso", value: "65g" },
                    { label: "Colore", value: "Nero opaco" },
                    { label: "Fissaggio", value: "Viti originali M6 (non incluse)" },
                    { label: "Garanzia", value: "12 mesi" },
                    { label: "Tempo di produzione", value: "3-5 giorni lavorativi" }
                ],
                compatibility: [
                    "Yamaha Ténéré 700 (2019-2026)",
                    "Yamaha Ténéré 700 Rally (2020-2026)",
                    "Yamaha Ténéré 700 World Raid (2022-2026)",
                    "Yamaha Ténéré 700 Extreme (2023-2026)"
                ],
                manuals: [
                    { name: "Guida alla sostituzione", filename: "guida-sostituzione-copri-pignone-t700.pdf", size: "1.5 MB" },
                    { name: "Scheda tecnica PETG-CF", filename: "scheda-tecnica-petg-cf.pdf", size: "1.1 MB" }
                ],
                sku: "AIT-T700-CPG-001",
                category: "Tenere 700",
                tags: ["Copri-pignone", "Tenere 700", "Stampa 3D", "Trasmissione", "Off-road", "Ricambio"],
                shipping: "Costi e tempi di spedizione concordati in chat dopo l'invio dell'ordine.",
                returns: "Reso gratuito entro 14 giorni dalla consegna se il prodotto non è stato installato."
            }
        ];

        // ============================================
        // DEFAULT NAV ITEMS
        // ============================================
        const defaultNavItems = [
            { id: 1, label: '🏠 Home',      page: 'home',     submenu: [] },
            { id: 2, label: '🛍️ Prodotti', page: 'products', submenu: [
                { id: 21, label: '🪖 Tenere 700',   page: 'products' },
                { id: 22, label: '🖨️ Stampa 3D',   page: 'products' },
                { id: 23, label: '🔫 Armeria',       page: 'products' },
                { id: 24, label: '📐 Progettazione', page: 'products' }
            ]}
        ];

        // ============================================
        // NAVBAR COMPONENT (data-driven)
        // ============================================
        function Navbar({ currentPage, setCurrentPage, cartCount, wishlistCount, onToggleMobileMenu, mobileMenuOpen, navItems }) {
            return (
                <header className="header">
                    <div className="header-container">
                        <div className="logo" onClick={() => setCurrentPage('home')}>
                            <img src="aitycons-full-logo.svg" alt="Aitycons" />
                        </div>

                        <nav>
                            <ul className="nav-menu">
                                {navItems.map(item => (
                                    <li key={item.id} className={item.submenu && item.submenu.length > 0 ? 'nav-item' : ''}>
                                        <a
                                            className={`nav-link ${currentPage === item.page ? 'active' : ''}`}
                                            onClick={() => setCurrentPage(item.page)}
                                        >
                                            {item.label}
                                            {item.submenu && item.submenu.length > 0 && <span className="dropdown-arrow">▼</span>}
                                        </a>
                                        {item.submenu && item.submenu.length > 0 && (
                                            <ul className="dropdown-menu">
                                                {item.submenu.map(sub => (
                                                    <li key={sub.id}>
                                                        <a onClick={() => setCurrentPage(sub.page)}>{sub.label}</a>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div className="header-icons">
                            <div className="icon-btn" onClick={() => setCurrentPage('wishlist')} title="Wishlist">
                                ❤️
                                {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
                            </div>
                            <div className="icon-btn" onClick={() => setCurrentPage('cart')} title="Carrello">
                                🛒
                                {cartCount > 0 && <span className="badge">{cartCount}</span>}
                            </div>
                            <div className="hamburger" onClick={onToggleMobileMenu}>
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    </div>
                </header>
            );
        }

        // ============================================
        // MOBILE MENU COMPONENT (data-driven)
        // ============================================
        function MobileMenu({ isOpen, currentPage, setCurrentPage, wishlistCount, cartCount, searchTerm, setSearchTerm, navItems }) {
            if (!isOpen) return null;

            return (
                <div className="mobile-menu active">
                    <input
                        type="text"
                        className="search-input mobile-search"
                        placeholder="Cerca prodotti..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {navItems.map(item => (
                        <React.Fragment key={item.id}>
                            <a
                                className={`nav-link ${currentPage === item.page ? 'active' : ''}`}
                                onClick={() => setCurrentPage(item.page)}
                            >
                                {item.label}
                            </a>
                            {item.submenu && item.submenu.map(sub => (
                                <a
                                    key={sub.id}
                                    className="nav-link"
                                    style={{paddingLeft:'36px', fontSize:'0.9rem'}}
                                    onClick={() => setCurrentPage(sub.page)}
                                >
                                    {sub.label}
                                </a>
                            ))}
                        </React.Fragment>
                    ))}
                </div>
            );
        }

        // ============================================
        // SEARCH BAR COMPONENT
        // ============================================
        function SearchBar({ searchTerm, setSearchTerm }) {
            return (
                <div className="search-container">
                    <span className="search-icon">🔍</span>
                    <input 
                        type="text" 
                        className="search-input" 
                        placeholder="Cerca prodotti..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            );
        }

        // ============================================
        // PRODUCT CARD COMPONENT
        // ============================================
        function ProductCard({ product, onAddToCart, onToggleWishlist, isWishlisted, onViewProduct }) {
            const stars = '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating);

            return (
                <div className="product-card" style={{cursor: 'pointer'}} onClick={() => onViewProduct && onViewProduct(product.id)}>
                    <div className="product-image-wrapper">
                        <img src={normalizePath(product.image)} alt={product.name} className="product-image" />
                        {product.badge && <span className="product-badge">{product.badge}</span>}
                        <button
                            className={`product-wishlist ${isWishlisted ? 'liked' : ''}`}
                            onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.id); }}
                        >
                            {isWishlisted ? '❤️' : '🤍'}
                        </button>
                    </div>
                    <div className="product-content">
                        <h3 className="product-name">{product.name}</h3>
                        <div className="product-rating">{stars}</div>
                        <div className="product-price">
                            <span className="price-current">€{product.price}</span>
                            {product.oldPrice && <span className="price-old">€{product.oldPrice}</span>}
                        </div>
                        <div className="product-actions">
                            <button className="btn btn-primary" onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}>
                                🛒 Aggiungi
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        // ============================================
        // PRODUCTS GRID COMPONENT
        // ============================================
        function ProductGrid({ products, onAddToCart, onToggleWishlist, wishlist, onViewProduct }) {
            if (products.length === 0) {
                return (
                    <div className="no-products">
                        <h3>🔍 Nessun prodotto trovato</h3>
                        <p>Prova a modificare la tua ricerca</p>
                    </div>
                );
            }

            return (
                <div className="products-grid">
                    {products.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={onAddToCart}
                            onToggleWishlist={onToggleWishlist}
                            isWishlisted={wishlist.includes(product.id)}
                            onViewProduct={onViewProduct}
                        />
                    ))}
                </div>
            );
        }

        // ============================================
        // CART ITEM COMPONENT
        // ============================================
        function CartItem({ item, onUpdateQuantity, onRemove }) {
            return (
                <div className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <div className="price">€{item.price}</div>
                        <div className="cart-item-quantity">
                            <button className="qty-btn" onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>−</button>
                            <span className="qty-value">{item.quantity}</span>
                            <button className="qty-btn" onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                        </div>
                    </div>
                    <button className="cart-item-remove" onClick={() => onRemove(item.id)}>🗑️</button>
                </div>
            );
        }

        // ============================================
        // CART PAGE COMPONENT
        // ============================================
        const WHATSAPP_NUMBER = '393451114861';

        function CartPage({ cart, onUpdateQuantity, onRemove, onClearCart, onCheckout }) {
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            const sendOrderToWhatsApp = () => {
                const lines = cart.map(item =>
                    `• ${item.name} — €${item.price.toFixed(2)} × ${item.quantity}`
                ).join('\n');
                const message =
                    `Ciao Aitycons! 👋\n\n` +
                    `Vorrei ordinare:\n\n${lines}\n\n` +
                    `Totale prodotti: €${total.toFixed(2)}\n\n` +
                    `Mi confermi disponibilità, costo di spedizione e modalità di pagamento? Grazie!`;
                const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
                window.open(url, '_blank', 'noopener,noreferrer');
            };

            if (cart.length === 0) {
                return (
                    <div className="page active">
                        <div className="container">
                            <div className="empty-cart">
                                <div className="icon">🛒</div>
                                <h3>Il tuo carrello è vuoto</h3>
                                <p>Aggiungi prodotti per iniziare</p>
                                <button className="btn btn-primary" onClick={onCheckout}>🛍️ Vai ai Prodotti</button>
                            </div>
                        </div>
                    </div>
                );
            }

            return (
                <div className="page active">
                    <div className="container">
                        <div className="page-header">
                            <h1 className="page-title">🛒 Carrello</h1>
                            <p className="page-subtitle">{cart.length} prodotti nel carrello</p>
                        </div>
                        <div className="cart-container">
                            <div className="cart-items">
                                {cart.map(item => (
                                    <CartItem 
                                        key={item.id} 
                                        item={item} 
                                        onUpdateQuantity={onUpdateQuantity}
                                        onRemove={onRemove}
                                    />
                                ))}
                                <button className="btn btn-secondary" onClick={onClearCart} style={{marginTop: '20px'}}>
                                    🗑️ Svuota Carrello
                                </button>
                            </div>
                            <div className="cart-summary">
                                <h2>Riepilogo</h2>
                                <div className="summary-row total">
                                    <span>Totale prodotti</span>
                                    <span className="value">€{total.toFixed(2)}</span>
                                </div>
                                <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '10px', marginBottom: '15px'}}>
                                    Spedizione e pagamento vengono concordati direttamente in chat dopo l'invio dell'ordine.
                                </p>
                                <button className="btn btn-primary" onClick={sendOrderToWhatsApp}>
                                    📲 Invia ordine su WhatsApp
                                </button>
                                <button className="btn btn-secondary" onClick={onCheckout}>
                                    ← Continua Shopping
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        // ============================================
        // WISHLIST PAGE COMPONENT
        // ============================================
        function WishlistPage({ wishlist, products, onAddToCart, onToggleWishlist, onViewProduct }) {
            const wishlistProducts = products.filter(p => wishlist.includes(p.id));

            return (
                <div className="page active">
                    <div className="container">
                        <div className="page-header">
                            <h1 className="page-title">❤️ Wishlist</h1>
                            <p className="page-subtitle">{wishlistProducts.length} prodotti salvati</p>
                        </div>
                        <div className="wishlist-section">
                            {wishlistProducts.length === 0 ? (
                                <div className="no-products">
                                    <h3>💔 Nessun prodotto nella wishlist</h3>
                                    <p>Aggiungi prodotti che ti piacciono</p>
                                </div>
                            ) : (
                                <ProductGrid
                                    products={wishlistProducts}
                                    onAddToCart={onAddToCart}
                                    onToggleWishlist={onToggleWishlist}
                                    wishlist={wishlist}
                                    onViewProduct={onViewProduct}
                                />
                            )}
                        </div>
                    </div>
                </div>
            );
        }

        // ============================================
        // INFO PAGE COMPONENT
        // ============================================
        function InfoPage() {
            return (
                <div className="page active">
                    <div className="container">
                        <div className="info-content">
                            <h2>ℹ️ Chi Siamo</h2>
                            <p>Benvenuto nel nostro negozio online! Siamo un'azienda italiana leader nel settore dell'elettronica di consumo.</p>
                            
                            <div className="info-grid">
                                <div className="info-card">
                                    <div className="icon">✅</div>
                                    <h3>Qualità Garantita</h3>
                                    <p>Tutti i prodotti sono selezionati per qualità e affidabilità</p>
                                </div>
                                <div className="info-card">
                                    <div className="icon">🚚</div>
                                    <h3>Spedizione</h3>
                                    <p>Costi e tempi concordati in chat dopo l'ordine</p>
                                </div>
                                <div className="info-card">
                                    <div className="icon">💬</div>
                                    <h3>Ordini su WhatsApp</h3>
                                    <p>Ti rispondiamo personalmente con dettagli e pagamento</p>
                                </div>
                            </div>

                            <h2 style={{marginTop: '40px'}}>📞 Contattaci</h2>
                            <p>Per ordini, informazioni e disponibilità scrivici direttamente su WhatsApp.</p>
                            <p style={{marginTop: '20px'}}>
                                <a
                                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary"
                                    style={{display: 'inline-block', textDecoration: 'none'}}
                                >
                                    💬 Scrivici su WhatsApp
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            );
        }

        // ============================================
        // PRODUCT DETAIL COMPONENT
        // ============================================
        function ProductDetail({ product, onAddToCart, onToggleWishlist, isWishlisted, onBack }) {
            const [selectedImage, setSelectedImage] = React.useState(0);
            const [activeTab, setActiveTab] = React.useState('description');
            const [quantity, setQuantity] = React.useState(1);
            const [lightboxOpen, setLightboxOpen] = React.useState(false);
            const [lightboxStart, setLightboxStart] = React.useState(0);

            const stars = '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating);
            const gallery = (product.gallery || [product.image]).map(normalizePath);

            const openLightbox = (index) => {
                setLightboxStart(index);
                setLightboxOpen(true);
            };

            const handleAddToCart = () => {
                for (let i = 0; i < quantity; i++) {
                    onAddToCart(product);
                }
            };

            const renderTabContent = () => {
                switch(activeTab) {
                    case 'specs':
                        return (
                            <table className="pd-specs-table">
                                <tbody>
                                    {(product.specs || []).map((spec, i) => (
                                        <tr key={i}>
                                            <td>{spec.label}</td>
                                            <td>{spec.value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        );
                    case 'compatibility':
                        return (
                            <ul className="pd-compat-list">
                                {(product.compatibility || []).map((item, i) => (
                                    <li key={i}>
                                        <span className="check">✅</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        );
                    case 'downloads':
                        return (
                            <div className="pd-downloads">
                                {(product.manuals || []).map((manual, i) => (
                                    <div className="pd-download-item" key={i}>
                                        <div className="pd-download-info">
                                            <span className="icon">📄</span>
                                            <div className="details">
                                                <h4>{manual.name}</h4>
                                                <span>PDF — {manual.size}</span>
                                            </div>
                                        </div>
                                        <button className="pd-download-btn">⬇ Scarica</button>
                                    </div>
                                ))}
                            </div>
                        );
                    case 'shipping':
                        return (
                            <div className="pd-shipping-info">
                                <div className="pd-shipping-block">
                                    <span className="icon">🚚</span>
                                    <div>
                                        <h4>Spedizione</h4>
                                        <p>{product.shipping || "Costi e tempi di spedizione concordati in chat dopo l'invio dell'ordine."}</p>
                                    </div>
                                </div>
                                <div className="pd-shipping-block">
                                    <span className="icon">💬</span>
                                    <div>
                                        <h4>Domande sul prodotto?</h4>
                                        <p>Scrivici su WhatsApp prima dell'acquisto: rispondiamo personalmente.</p>
                                    </div>
                                </div>
                            </div>
                        );
                    default: // description
                        return (
                            <div className="pd-description">
                                <p>{product.longDescription || product.description}</p>
                            </div>
                        );
                }
            };

            return (
                <div className="page active">
                    <div className="product-detail">
                        {/* Breadcrumb */}
                        <div className="pd-breadcrumb">
                            <a onClick={onBack}>Home</a>
                            <span className="separator">›</span>
                            <a onClick={onBack}>Prodotti</a>
                            <span className="separator">›</span>
                            {product.category && (
                                <>
                                    <a onClick={onBack}>{product.category}</a>
                                    <span className="separator">›</span>
                                </>
                            )}
                            <span className="current">{product.name}</span>
                        </div>

                        {/* Lightbox */}
                        {lightboxOpen && (
                            <Lightbox
                                images={gallery}
                                startIndex={lightboxStart}
                                onClose={() => setLightboxOpen(false)}
                            />
                        )}

                        {/* Main: Gallery + Info */}
                        <div className="pd-main">
                            {/* Gallery */}
                            <div className="pd-gallery">
                                <div className="pd-gallery-main">
                                    <img
                                        src={gallery[selectedImage]}
                                        alt={product.name}
                                        onClick={() => openLightbox(selectedImage)}
                                    />
                                </div>
                                {gallery.length > 1 && (
                                    <div className="pd-gallery-thumbs">
                                        {gallery.map((img, i) => (
                                            <div
                                                key={i}
                                                className={`pd-thumb ${i === selectedImage ? 'active' : ''}`}
                                                onClick={() => setSelectedImage(i)}
                                            >
                                                <img src={img} alt={`${product.name} - ${i + 1}`} />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Product Info */}
                            <div className="pd-info">
                                {product.badge && <span className="pd-badge">{product.badge}</span>}
                                <h1 className="pd-title">{product.name}</h1>
                                <span className="pd-sku">SKU: {product.sku || '—'}</span>

                                <div className="pd-rating-row">
                                    <span className="pd-stars">{stars}</span>
                                    <span className="pd-rating-text">{product.rating}/5</span>
                                </div>

                                <div className="pd-price-row">
                                    <span className="pd-price">€{product.price}</span>
                                    {product.oldPrice && <span className="pd-price-old">€{product.oldPrice}</span>}
                                </div>
                                <span className="pd-price-vat">IVA inclusa</span>

                                <p className="pd-description">{product.description}</p>

                                {/* Tags */}
                                {product.tags && (
                                    <div className="pd-tags">
                                        {product.tags.map((tag, i) => (
                                            <span key={i} className="pd-tag">{tag}</span>
                                        ))}
                                    </div>
                                )}

                                {/* Quantity */}
                                <div className="pd-quantity">
                                    <label>Quantità:</label>
                                    <div className="pd-qty-controls">
                                        <button className="pd-qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                                        <span className="pd-qty-value">{quantity}</span>
                                        <button className="pd-qty-btn" onClick={() => setQuantity(quantity + 1)}>+</button>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="pd-actions">
                                    <button className="btn btn-primary" onClick={handleAddToCart}>
                                        🛒 Aggiungi al Carrello
                                    </button>
                                    <button
                                        className="btn-wishlist"
                                        onClick={() => onToggleWishlist(product.id)}
                                    >
                                        {isWishlisted ? '❤️' : '🤍'}
                                    </button>
                                </div>

                                {/* Info badges */}
                                <div className="pd-info-badges">
                                    <div className="pd-info-badge">
                                        <span className="icon">🚚</span>
                                        <div className="text">
                                            <strong>Spedizione gratuita</strong>
                                            Per ordini sopra €50
                                        </div>
                                    </div>
                                    <div className="pd-info-badge">
                                        <span className="icon">🛡️</span>
                                        <div className="text">
                                            <strong>Garanzia 12 mesi</strong>
                                            Sostituzione gratuita
                                        </div>
                                    </div>
                                    <div className="pd-info-badge">
                                        <span className="icon">🖨️</span>
                                        <div className="text">
                                            <strong>Stampa 3D</strong>
                                            Produzione on-demand
                                        </div>
                                    </div>
                                    <div className="pd-info-badge">
                                        <span className="icon">🔄</span>
                                        <div className="text">
                                            <strong>Reso 14 giorni</strong>
                                            Se non installato
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="pd-tabs">
                            <div className="pd-tabs-nav">
                                <button className={`pd-tab-btn ${activeTab === 'description' ? 'active' : ''}`} onClick={() => setActiveTab('description')}>📋 Descrizione</button>
                                <button className={`pd-tab-btn ${activeTab === 'specs' ? 'active' : ''}`} onClick={() => setActiveTab('specs')}>⚙️ Specifiche</button>
                                <button className={`pd-tab-btn ${activeTab === 'compatibility' ? 'active' : ''}`} onClick={() => setActiveTab('compatibility')}>🔧 Compatibilità</button>
                                <button className={`pd-tab-btn ${activeTab === 'downloads' ? 'active' : ''}`} onClick={() => setActiveTab('downloads')}>📥 Download</button>
                                <button className={`pd-tab-btn ${activeTab === 'shipping' ? 'active' : ''}`} onClick={() => setActiveTab('shipping')}>🚚 Spedizione</button>
                            </div>
                            <div className="pd-tab-content">
                                {renderTabContent()}
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        // ============================================
        // ADMIN LOGIN COMPONENT
        // ============================================
        // ============================================
        // LIGHTBOX COMPONENT
        // ============================================
        function Lightbox({ images, startIndex, onClose }) {
            const [current, setCurrent] = React.useState(startIndex || 0);

            const prev = (e) => {
                e && e.stopPropagation();
                setCurrent(c => (c - 1 + images.length) % images.length);
            };
            const next = (e) => {
                e && e.stopPropagation();
                setCurrent(c => (c + 1) % images.length);
            };

            React.useEffect(() => {
                const handleKey = (e) => {
                    if (e.key === 'Escape')      onClose();
                    if (e.key === 'ArrowLeft')   prev();
                    if (e.key === 'ArrowRight')  next();
                };
                window.addEventListener('keydown', handleKey);
                return () => window.removeEventListener('keydown', handleKey);
            }, []);

            return (
                <div className="lightbox-overlay" onClick={onClose}>
                    <button className="lightbox-close" onClick={onClose}>✕</button>

                    {images.length > 1 && (
                        <button className="lightbox-arrow prev" onClick={prev}>‹</button>
                    )}

                    <img
                        key={current}
                        className="lightbox-img"
                        src={images[current]}
                        alt={`Immagine ${current + 1}`}
                        onClick={e => e.stopPropagation()}
                    />

                    {images.length > 1 && (
                        <button className="lightbox-arrow next" onClick={next}>›</button>
                    )}

                    {images.length > 1 && (
                        <div className="lightbox-thumbs" onClick={e => e.stopPropagation()}>
                            {images.map((img, i) => (
                                <div
                                    key={i}
                                    className={`lightbox-thumb-dot ${i === current ? 'active' : ''}`}
                                    onClick={() => setCurrent(i)}
                                >
                                    <img src={img} alt="" />
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="lightbox-counter">{current + 1} / {images.length}</div>
                </div>
            );
        }

        // ============================================
        // NAV EDITOR COMPONENT
        // ============================================
        const PAGE_OPTIONS = [
            { value: 'home',     label: '🏠 Home' },
            { value: 'products', label: '🛍️ Prodotti' },
            { value: 'cart',     label: '🛒 Carrello' },
            { value: 'wishlist', label: '❤️ Wishlist' },
            { value: 'info',     label: 'ℹ️ Info' },
        ];

        function NavEditor({ navItems, onSave }) {
            const [items, setItems] = React.useState(navItems);
            const [expandedId, setExpandedId] = React.useState(null);
            const [editingItem, setEditingItem] = React.useState(null);  // { id, label, page, isNew, parentId }
            const [newTop, setNewTop] = React.useState({ label: '', page: 'home' });
            const [newSub, setNewSub] = React.useState({});            // { [parentId]: { label, page } }
            const [saved, setSaved] = React.useState(false);

            const nextId = () => Date.now() + Math.random();

            // Move item up/down
            const moveItem = (index, dir, parentId) => {
                const updated = items.map(item => {
                    if (parentId && item.id === parentId) {
                        const subs = [...item.submenu];
                        const newIdx = index + dir;
                        if (newIdx < 0 || newIdx >= subs.length) return item;
                        [subs[index], subs[newIdx]] = [subs[newIdx], subs[index]];
                        return { ...item, submenu: subs };
                    }
                    return item;
                });
                if (!parentId) {
                    const arr = [...updated];
                    const newIdx = index + dir;
                    if (newIdx < 0 || newIdx >= arr.length) return;
                    [arr[index], arr[newIdx]] = [arr[newIdx], arr[index]];
                    setItems(arr);
                } else {
                    setItems(updated);
                }
            };

            // Delete top-level or sub
            const deleteItem = (id, parentId) => {
                if (!confirm('Eliminare questa voce?')) return;
                if (parentId) {
                    setItems(items.map(it => it.id === parentId
                        ? { ...it, submenu: it.submenu.filter(s => s.id !== id) }
                        : it
                    ));
                } else {
                    setItems(items.filter(it => it.id !== id));
                }
            };

            // Add top-level item
            const addTopItem = () => {
                if (!newTop.label.trim()) return;
                setItems([...items, { id: nextId(), label: newTop.label.trim(), page: newTop.page, submenu: [] }]);
                setNewTop({ label: '', page: 'home' });
            };

            // Add sub item
            const addSubItem = (parentId) => {
                const s = newSub[parentId] || { label: '', page: 'products' };
                if (!s.label.trim()) return;
                setItems(items.map(it => it.id === parentId
                    ? { ...it, submenu: [...(it.submenu || []), { id: nextId(), label: s.label.trim(), page: s.page }] }
                    : it
                ));
                setNewSub({ ...newSub, [parentId]: { label: '', page: 'products' } });
            };

            // Start inline edit
            const startEdit = (item, parentId) => {
                setEditingItem({ id: item.id, label: item.label, page: item.page, parentId: parentId || null });
            };

            // Confirm edit
            const confirmEdit = () => {
                const { id, label, page, parentId } = editingItem;
                if (parentId) {
                    setItems(items.map(it => it.id === parentId
                        ? { ...it, submenu: it.submenu.map(s => s.id === id ? { ...s, label, page } : s) }
                        : it
                    ));
                } else {
                    setItems(items.map(it => it.id === id ? { ...it, label, page } : it));
                }
                setEditingItem(null);
            };

            // Save all
            const handleSave = () => {
                onSave(items);
                setSaved(true);
                setTimeout(() => setSaved(false), 2500);
            };

            return (
                <div>
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px'}}>
                        <h2 style={{fontSize:'1.1rem', color:'var(--text-primary)'}}>🧭 Voci di Navigazione</h2>
                        <button className="btn btn-primary" style={{padding:'10px 24px'}} onClick={handleSave}>
                            {saved ? '✅ Salvato!' : '💾 Salva Navigazione'}
                        </button>
                    </div>

                    <div className="nav-editor">
                        {items.map((item, idx) => {
                            const isEditing = editingItem && editingItem.id === item.id && !editingItem.parentId;
                            return (
                                <div key={item.id} className="nav-item-row">
                                    <div className="nav-item-header">
                                        <span className="drag-handle">⠿</span>
                                        {isEditing ? (
                                            <div className="nav-inline-form" style={{flex:1}}>
                                                <input value={editingItem.label} placeholder="Testo voce"
                                                    onChange={e => setEditingItem({...editingItem, label: e.target.value})} />
                                                <select value={editingItem.page} onChange={e => setEditingItem({...editingItem, page: e.target.value})}>
                                                    {PAGE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                                                    <option value="_custom">Personalizzata…</option>
                                                </select>
                                                {editingItem.page === '_custom' && (
                                                    <input value={editingItem.customPage || ''} placeholder="slug-pagina"
                                                        onChange={e => setEditingItem({...editingItem, page: e.target.value})} />
                                                )}
                                                <button className="admin-btn-sm" onClick={confirmEdit}>✓</button>
                                                <button className="admin-btn-sm" onClick={() => setEditingItem(null)}>✕</button>
                                            </div>
                                        ) : (
                                            <>
                                                <span className="nav-label">{item.label}</span>
                                                <span className="nav-page-tag">{item.page}</span>
                                                <div className="nav-actions">
                                                    <button className="admin-btn-sm" title="Su" onClick={() => moveItem(idx, -1, null)} disabled={idx===0}>↑</button>
                                                    <button className="admin-btn-sm" title="Giù" onClick={() => moveItem(idx, 1, null)} disabled={idx===items.length-1}>↓</button>
                                                    <button className="admin-btn-sm" title="Modifica" onClick={() => startEdit(item, null)}>✏️</button>
                                                    <button className="admin-btn-sm" title={expandedId===item.id ? 'Chiudi sottomenu' : 'Gestisci sottomenu'}
                                                        onClick={() => setExpandedId(expandedId===item.id ? null : item.id)}>
                                                        {item.submenu && item.submenu.length > 0 ? `📂 ${item.submenu.length}` : '📂'}
                                                    </button>
                                                    <button className="admin-btn-sm danger" title="Elimina" onClick={() => deleteItem(item.id, null)}>🗑</button>
                                                </div>
                                            </>
                                        )}
                                    </div>

                                    {expandedId === item.id && (
                                        <div className="nav-submenu-section">
                                            <div style={{fontSize:'0.8rem', color:'var(--text-muted)', marginBottom:'8px'}}>Sottovoci</div>
                                            <div className="nav-submenu-list">
                                                {(item.submenu || []).map((sub, sIdx) => {
                                                    const isEditingSub = editingItem && editingItem.id === sub.id && editingItem.parentId === item.id;
                                                    return (
                                                        <div key={sub.id} className="nav-sub-row">
                                                            {isEditingSub ? (
                                                                <div className="nav-inline-form" style={{flex:1}}>
                                                                    <input value={editingItem.label} placeholder="Testo"
                                                                        onChange={e => setEditingItem({...editingItem, label: e.target.value})} />
                                                                    <select value={editingItem.page} onChange={e => setEditingItem({...editingItem, page: e.target.value})}>
                                                                        {PAGE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                                                                        <option value="_custom">Personalizzata…</option>
                                                                    </select>
                                                                    <button className="admin-btn-sm" onClick={confirmEdit}>✓</button>
                                                                    <button className="admin-btn-sm" onClick={() => setEditingItem(null)}>✕</button>
                                                                </div>
                                                            ) : (
                                                                <>
                                                                    <span className="nav-label">{sub.label}</span>
                                                                    <span className="nav-page-tag">{sub.page}</span>
                                                                    <div className="nav-actions">
                                                                        <button className="admin-btn-sm" onClick={() => moveItem(sIdx, -1, item.id)} disabled={sIdx===0}>↑</button>
                                                                        <button className="admin-btn-sm" onClick={() => moveItem(sIdx, 1, item.id)} disabled={sIdx===(item.submenu.length-1)}>↓</button>
                                                                        <button className="admin-btn-sm" onClick={() => startEdit(sub, item.id)}>✏️</button>
                                                                        <button className="admin-btn-sm danger" onClick={() => deleteItem(sub.id, item.id)}>🗑</button>
                                                                    </div>
                                                                </>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                            {/* Add sub form */}
                                            <div className="nav-inline-form">
                                                <input
                                                    value={(newSub[item.id] || {}).label || ''}
                                                    placeholder="+ Nuova sottovoce"
                                                    onChange={e => setNewSub({...newSub, [item.id]: {...(newSub[item.id]||{label:'',page:'products'}), label: e.target.value}})}
                                                    onKeyDown={e => e.key === 'Enter' && addSubItem(item.id)}
                                                />
                                                <select
                                                    value={(newSub[item.id] || {}).page || 'products'}
                                                    onChange={e => setNewSub({...newSub, [item.id]: {...(newSub[item.id]||{label:'',page:'products'}), page: e.target.value}})}
                                                >
                                                    {PAGE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                                                </select>
                                                <button className="admin-btn-sm" onClick={() => addSubItem(item.id)}>➕ Aggiungi</button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Add top-level item */}
                    <div className="nav-add-top" style={{marginTop:'16px'}}>
                        <div className="field">
                            <label>Nuova voce principale</label>
                            <input
                                className="admin-input"
                                value={newTop.label}
                                placeholder="Es. 🔧 Servizi"
                                onChange={e => setNewTop({...newTop, label: e.target.value})}
                                onKeyDown={e => e.key === 'Enter' && addTopItem()}
                                style={{padding:'10px 14px'}}
                            />
                        </div>
                        <div className="field">
                            <label>Pagina di destinazione</label>
                            <select
                                className="admin-input"
                                value={newTop.page}
                                onChange={e => setNewTop({...newTop, page: e.target.value})}
                                style={{padding:'10px 14px'}}
                            >
                                {PAGE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                            </select>
                        </div>
                        <button className="btn btn-primary" style={{marginTop:'22px', padding:'10px 22px', whiteSpace:'nowrap'}} onClick={addTopItem}>
                            ➕ Aggiungi Voce
                        </button>
                    </div>
                </div>
            );
        }

        function AdminLogin({ onLogin }) {
            const [username, setUsername] = React.useState('');
            const [password, setPassword] = React.useState('');
            const [error, setError] = React.useState('');

            const handleSubmit = (e) => {
                e.preventDefault();
                if (username === 'Fratack' && password === '$ono1Milionario!') {
                    onLogin(true);
                    setError('');
                } else {
                    setError('Credenziali non valide');
                }
            };

            return (
                <div className="page active">
                    <div className="admin-login">
                        <div className="login-card">
                            <h2>🔐 Area Admin</h2>
                            <p className="subtitle">Accedi per gestire i prodotti</p>
                            {error && <div className="error-msg">{error}</div>}
                            <form onSubmit={handleSubmit}>
                                <div className="admin-form-group">
                                    <label>Username</label>
                                    <input type="text" className="admin-input" placeholder="Inserisci username"
                                        value={username} onChange={e => setUsername(e.target.value)} />
                                </div>
                                <div className="admin-form-group">
                                    <label>Password</label>
                                    <input type="password" className="admin-input" placeholder="Inserisci password"
                                        value={password} onChange={e => setPassword(e.target.value)} />
                                </div>
                                <button type="submit" className="btn btn-primary" style={{width:'100%', marginTop:'10px', padding:'16px'}}>
                                    Accedi
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            );
        }

        // ============================================
        // ADD PRODUCT FORM COMPONENT
        // ============================================
        function AddProductForm({ onSave, onCancel, editProduct }) {
            const emptyProduct = {
                name: '', description: '', longDescription: '', price: '', oldPrice: '',
                category: 'Tenere 700', badge: '', sku: '',
                image: '', galleryUrls: '',
                specs: [], compatibility: [], manuals: [], tags: [],
                printColors: [],
                customizable: false, printMaterial: 'PETG', printProcess: 'FDM',
                weight: '', productionTime: '3-5 giorni lavorativi',
                shipping: "Costi e tempi di spedizione concordati in chat dopo l'invio dell'ordine.",
                returns: 'Reso gratuito entro 14 giorni dalla consegna se il prodotto non è stato installato.'
            };

            const [form, setForm] = React.useState(editProduct ? {
                ...emptyProduct, ...editProduct,
                price: String(editProduct.price || ''),
                oldPrice: editProduct.oldPrice ? String(editProduct.oldPrice) : '',
                galleryUrls: (editProduct.gallery || []).join(', '),
                printColors: editProduct.printColors || [],
                specs: editProduct.specs || [],
                compatibility: editProduct.compatibility || [],
                manuals: editProduct.manuals || [],
                tags: editProduct.tags || []
            } : emptyProduct);

            const [success, setSuccess] = React.useState('');

            // Temp inputs for list items
            const [specLabel, setSpecLabel] = React.useState('');
            const [specValue, setSpecValue] = React.useState('');
            const [compatItem, setCompatItem] = React.useState('');
            const [tagItem, setTagItem] = React.useState('');
            const [manualName, setManualName] = React.useState('');
            const [manualFile, setManualFile] = React.useState('');
            const [manualSize, setManualSize] = React.useState('');
            const [colorName, setColorName] = React.useState('');
            const [colorHex, setColorHex] = React.useState('#000000');
            const [colorExtra, setColorExtra] = React.useState('0');

            const set = (field, val) => setForm(prev => ({...prev, [field]: val}));

            const addSpec = () => {
                if (specLabel && specValue) {
                    set('specs', [...form.specs, {label: specLabel, value: specValue}]);
                    setSpecLabel(''); setSpecValue('');
                }
            };

            const addCompat = () => {
                if (compatItem) { set('compatibility', [...form.compatibility, compatItem]); setCompatItem(''); }
            };

            const addTag = () => {
                if (tagItem) { set('tags', [...form.tags, tagItem]); setTagItem(''); }
            };

            const addManual = () => {
                if (manualName && manualFile) {
                    set('manuals', [...form.manuals, {name: manualName, filename: manualFile, size: manualSize || '—'}]);
                    setManualName(''); setManualFile(''); setManualSize('');
                }
            };

            const addColor = () => {
                if (colorName) {
                    set('printColors', [...form.printColors, {name: colorName, hex: colorHex, extraCost: parseFloat(colorExtra) || 0}]);
                    setColorName(''); setColorHex('#000000'); setColorExtra('0');
                }
            };

            const removeItem = (field, index) => {
                set(field, form[field].filter((_, i) => i !== index));
            };

            const handleSubmit = (e) => {
                e.preventDefault();
                if (!form.name || !form.price) { alert('Nome e prezzo sono obbligatori'); return; }

                const gallery = (form.galleryUrls ? form.galleryUrls.split(',').map(u => normalizePath(u.trim())).filter(Boolean) : []);
                const mainImage = normalizePath(form.image);
                if (mainImage && gallery.length === 0) gallery.push(mainImage);

                const product = {
                    id: editProduct ? editProduct.id : Date.now(),
                    name: form.name,
                    description: form.description,
                    longDescription: form.longDescription,
                    price: parseFloat(form.price),
                    oldPrice: form.oldPrice ? parseFloat(form.oldPrice) : null,
                    image: mainImage || gallery[0] || '',
                    rating: 5,
                    badge: form.badge || null,
                    gallery: gallery,
                    specs: form.specs,
                    compatibility: form.compatibility,
                    manuals: form.manuals,
                    tags: form.tags,
                    sku: form.sku,
                    category: form.category,
                    printColors: form.printColors,
                    customizable: form.customizable,
                    printMaterial: form.printMaterial,
                    printProcess: form.printProcess,
                    weight: form.weight,
                    productionTime: form.productionTime,
                    shipping: form.shipping,
                    returns: form.returns
                };

                onSave(product);
                setSuccess(editProduct ? 'Prodotto aggiornato!' : 'Prodotto aggiunto!');
                if (!editProduct) setForm(emptyProduct);
                setTimeout(() => setSuccess(''), 3000);
            };

            const categories = ['Tenere 700', 'Stampa 3D', 'Armeria', 'Progettazione', 'Arduino', 'Raspberry Pi', 'Droni FPV', 'Altro'];
            const badges = ['', 'New', 'Best Seller', 'Sale', 'Hot', 'Pro', 'Limited'];
            const materials = ['PLA', 'PETG', 'PETG-CF', 'ASA', 'ABS', 'Nylon', 'TPU', 'Resina', 'Altro'];

            return (
                <form onSubmit={handleSubmit}>
                    {success && <div className="admin-success-msg">✅ {success}</div>}

                    {/* Info base */}
                    <div className="admin-form-card">
                        <h3>📦 Informazioni Prodotto</h3>
                        <div className="admin-form-row">
                            <div className="admin-form-group">
                                <label>Nome prodotto *</label>
                                <input className="admin-input" placeholder="es. Centralina ABS Tenere 700"
                                    value={form.name} onChange={e => set('name', e.target.value)} required />
                            </div>
                            <div className="admin-form-group">
                                <label>SKU</label>
                                <input className="admin-input" placeholder="es. AIT-T700-ABS-001"
                                    value={form.sku} onChange={e => set('sku', e.target.value)} />
                            </div>
                        </div>
                        <div className="admin-form-group">
                            <label>Descrizione breve</label>
                            <input className="admin-input" placeholder="Visibile nella card prodotto"
                                value={form.description} onChange={e => set('description', e.target.value)} />
                        </div>
                        <div className="admin-form-group">
                            <label>Descrizione completa</label>
                            <textarea className="admin-textarea" placeholder="Descrizione dettagliata visibile nella pagina prodotto"
                                value={form.longDescription} onChange={e => set('longDescription', e.target.value)} />
                        </div>
                        <div className="admin-form-row three-col">
                            <div className="admin-form-group">
                                <label>Categoria</label>
                                <select className="admin-select" value={form.category} onChange={e => set('category', e.target.value)}>
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="admin-form-group">
                                <label>Badge</label>
                                <select className="admin-select" value={form.badge} onChange={e => set('badge', e.target.value)}>
                                    {badges.map(b => <option key={b} value={b}>{b || '— Nessuno —'}</option>)}
                                </select>
                            </div>
                            <div className="admin-form-group">
                                <label>Peso</label>
                                <input className="admin-input" placeholder="es. 185g" value={form.weight} onChange={e => set('weight', e.target.value)} />
                            </div>
                        </div>
                    </div>

                    {/* Prezzo e offerte */}
                    <div className="admin-form-card">
                        <h3>💰 Prezzo e Offerte</h3>
                        <div className="admin-form-row three-col">
                            <div className="admin-form-group">
                                <label>Prezzo (€) *</label>
                                <input type="number" step="0.01" className="admin-input" placeholder="es. 110"
                                    value={form.price} onChange={e => set('price', e.target.value)} required />
                            </div>
                            <div className="admin-form-group">
                                <label>Prezzo originale (€) — barrato</label>
                                <input type="number" step="0.01" className="admin-input" placeholder="Lascia vuoto se non in offerta"
                                    value={form.oldPrice} onChange={e => set('oldPrice', e.target.value)} />
                            </div>
                            <div className="admin-form-group">
                                <label>Tempo di produzione</label>
                                <input className="admin-input" value={form.productionTime} onChange={e => set('productionTime', e.target.value)} />
                            </div>
                        </div>
                    </div>

                    {/* Stampa 3D */}
                    <div className="admin-form-card">
                        <h3>🖨️ Personalizzazione Stampa 3D</h3>
                        <div className="admin-form-row three-col">
                            <div className="admin-form-group">
                                <label>Materiale stampa</label>
                                <select className="admin-select" value={form.printMaterial} onChange={e => set('printMaterial', e.target.value)}>
                                    {materials.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                            </div>
                            <div className="admin-form-group">
                                <label>Processo</label>
                                <select className="admin-select" value={form.printProcess} onChange={e => set('printProcess', e.target.value)}>
                                    <option value="FDM">FDM</option>
                                    <option value="SLA">SLA (Resina)</option>
                                    <option value="SLS">SLS</option>
                                </select>
                            </div>
                            <div className="admin-form-group" style={{display:'flex', alignItems:'center', gap:'10px', paddingTop:'26px'}}>
                                <input type="checkbox" checked={form.customizable} onChange={e => set('customizable', e.target.checked)} />
                                <label style={{margin:0}}>Colore personalizzabile dal cliente</label>
                            </div>
                        </div>

                        <div className="admin-form-group">
                            <label>Colori disponibili</label>
                            <div className="admin-form-row three-col">
                                <input className="admin-input" placeholder="Nome colore" value={colorName} onChange={e => setColorName(e.target.value)} />
                                <div style={{display:'flex', gap:'8px', alignItems:'center'}}>
                                    <input type="color" value={colorHex} onChange={e => setColorHex(e.target.value)} style={{width:'50px', height:'42px', border:'none', borderRadius:'8px', cursor:'pointer'}} />
                                    <input className="admin-input" placeholder="Sovrapprezzo €" value={colorExtra} onChange={e => setColorExtra(e.target.value)} style={{flex:1}} />
                                </div>
                                <button type="button" className="btn btn-primary" onClick={addColor} style={{padding:'12px'}}>+ Aggiungi colore</button>
                            </div>
                            <div className="admin-color-chips">
                                {form.printColors.map((c, i) => (
                                    <span key={i} className="admin-color-chip">
                                        <span className="swatch" style={{background: c.hex}}></span>
                                        {c.name} {c.extraCost > 0 ? `(+€${c.extraCost})` : ''}
                                        <span className="remove" onClick={() => removeItem('printColors', i)}>×</span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Immagini */}
                    <div className="admin-form-card">
                        <h3>📸 Immagini</h3>

                        {/* Immagine principale */}
                        <div className="admin-form-group">
                            <label>Immagine principale</label>
                            <div style={{display:'flex', gap:'8px', alignItems:'center'}}>
                                <input
                                    className="admin-input"
                                    placeholder="products/nome-cartella/images/foto.jpg"
                                    value={form.image}
                                    onChange={e => set('image', normalizePath(e.target.value))}
                                    style={{flex:1}}
                                />
                                <label style={{
                                    background:'var(--bg-card-hover)', border:'1px solid rgba(255,255,255,0.15)',
                                    padding:'12px 16px', borderRadius:'10px', cursor:'pointer',
                                    color:'var(--text-secondary)', whiteSpace:'nowrap', fontSize:'0.85rem'
                                }}>
                                    📁 Sfoglia
                                    <input type="file" accept="image/*" style={{display:'none'}}
                                        onChange={e => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                const slug = (form.name || 'prodotto').toLowerCase().replace(/[^a-z0-9]+/g, '-');
                                                set('image', `products/${slug}/images/${file.name}`);
                                            }
                                        }}
                                    />
                                </label>
                            </div>
                            {form.image && (
                                <div style={{marginTop:'8px'}}>
                                    <img src={normalizePath(form.image)} alt="anteprima"
                                        style={{maxWidth:'130px', maxHeight:'100px', borderRadius:'8px', objectFit:'cover', border:'1px solid rgba(255,255,255,0.1)'}}
                                        onError={e => { e.target.style.opacity='0.3'; e.target.alt='Immagine non trovata'; }}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Galleria */}
                        <div className="admin-form-group">
                            <label>Galleria (paths separati da virgola)</label>
                            <div style={{display:'flex', gap:'8px', alignItems:'flex-start'}}>
                                <textarea
                                    className="admin-textarea"
                                    placeholder="products/…/img1.jpg, products/…/img2.jpg"
                                    value={form.galleryUrls}
                                    onChange={e => set('galleryUrls', e.target.value)}
                                    style={{minHeight:'60px', flex:1}}
                                />
                                <label style={{
                                    background:'var(--bg-card-hover)', border:'1px solid rgba(255,255,255,0.15)',
                                    padding:'12px 16px', borderRadius:'10px', cursor:'pointer',
                                    color:'var(--text-secondary)', whiteSpace:'nowrap', fontSize:'0.85rem', marginTop:'0'
                                }}>
                                    📁 Sfoglia
                                    <input type="file" accept="image/*" multiple style={{display:'none'}}
                                        onChange={e => {
                                            const files = Array.from(e.target.files);
                                            const slug = (form.name || 'prodotto').toLowerCase().replace(/[^a-z0-9]+/g, '-');
                                            const paths = files.map(f => `products/${slug}/images/${f.name}`).join(', ');
                                            set('galleryUrls', form.galleryUrls ? form.galleryUrls + ', ' + paths : paths);
                                        }}
                                    />
                                </label>
                            </div>
                            {/* Anteprime galleria */}
                            {form.galleryUrls && (
                                <div style={{display:'flex', gap:'6px', flexWrap:'wrap', marginTop:'8px'}}>
                                    {form.galleryUrls.split(',').map(u => u.trim()).filter(Boolean).map((url, i) => (
                                        <img key={i} src={normalizePath(url)} alt=""
                                            style={{width:'64px', height:'52px', objectFit:'cover', borderRadius:'6px', border:'1px solid rgba(255,255,255,0.1)'}}
                                            onError={e => { e.target.style.opacity='0.2'; }}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        <p style={{fontSize:'0.78rem', color:'var(--text-muted)', marginTop:'4px', lineHeight:'1.5'}}>
                            💡 Metti i file nella cartella del progetto e usa percorsi relativi:<br/>
                            <code style={{color:'var(--accent-violet)'}}>products/nome-prodotto/images/foto.jpg</code>
                        </p>
                    </div>

                    {/* Specifiche */}
                    <div className="admin-form-card">
                        <h3>⚙️ Specifiche Tecniche</h3>
                        <div className="admin-list-input">
                            <input className="admin-input" placeholder="Proprietà" value={specLabel} onChange={e => setSpecLabel(e.target.value)} />
                            <input className="admin-input" placeholder="Valore" value={specValue} onChange={e => setSpecValue(e.target.value)} />
                            <button type="button" className="btn btn-primary" onClick={addSpec} style={{padding:'12px 20px', whiteSpace:'nowrap'}}>+ Aggiungi</button>
                        </div>
                        <div className="admin-list-items">
                            {form.specs.map((s, i) => (
                                <div key={i} className="admin-list-item">
                                    <span><strong>{s.label}:</strong> {s.value}</span>
                                    <span className="remove" onClick={() => removeItem('specs', i)}>×</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Compatibilità */}
                    <div className="admin-form-card">
                        <h3>🔧 Compatibilità</h3>
                        <div className="admin-list-input">
                            <input className="admin-input" placeholder="es. Yamaha Ténéré 700 (2019-2026)" value={compatItem} onChange={e => setCompatItem(e.target.value)} />
                            <button type="button" className="btn btn-primary" onClick={addCompat} style={{padding:'12px 20px', whiteSpace:'nowrap'}}>+ Aggiungi</button>
                        </div>
                        <div className="admin-list-items">
                            {form.compatibility.map((c, i) => (
                                <div key={i} className="admin-list-item">
                                    <span>{c}</span>
                                    <span className="remove" onClick={() => removeItem('compatibility', i)}>×</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tags */}
                    <div className="admin-form-card">
                        <h3>🏷️ Tags</h3>
                        <div className="admin-list-input">
                            <input className="admin-input" placeholder="es. Off-road" value={tagItem} onChange={e => setTagItem(e.target.value)} />
                            <button type="button" className="btn btn-primary" onClick={addTag} style={{padding:'12px 20px', whiteSpace:'nowrap'}}>+ Aggiungi</button>
                        </div>
                        <div className="admin-color-chips" style={{marginTop:'10px'}}>
                            {form.tags.map((t, i) => (
                                <span key={i} className="admin-color-chip">
                                    {t} <span className="remove" onClick={() => removeItem('tags', i)}>×</span>
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Manuali / Download */}
                    <div className="admin-form-card">
                        <h3>📥 Manuali e Download</h3>
                        <div className="admin-form-row three-col">
                            <input className="admin-input" placeholder="Nome documento" value={manualName} onChange={e => setManualName(e.target.value)} />
                            <input className="admin-input" placeholder="Nome file (es. guida.pdf)" value={manualFile} onChange={e => setManualFile(e.target.value)} />
                            <div style={{display:'flex', gap:'8px'}}>
                                <input className="admin-input" placeholder="Dimensione" value={manualSize} onChange={e => setManualSize(e.target.value)} />
                                <button type="button" className="btn btn-primary" onClick={addManual} style={{padding:'12px', whiteSpace:'nowrap'}}>+</button>
                            </div>
                        </div>
                        <div className="admin-list-items">
                            {form.manuals.map((m, i) => (
                                <div key={i} className="admin-list-item">
                                    <span>📄 {m.name} — {m.filename} ({m.size})</span>
                                    <span className="remove" onClick={() => removeItem('manuals', i)}>×</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Spedizione */}
                    <div className="admin-form-card">
                        <h3>🚚 Spedizione e Resi</h3>
                        <div className="admin-form-group">
                            <label>Info spedizione</label>
                            <textarea className="admin-textarea" value={form.shipping} onChange={e => set('shipping', e.target.value)} style={{minHeight:'60px'}} />
                        </div>
                        <div className="admin-form-group">
                            <label>Politica resi</label>
                            <textarea className="admin-textarea" value={form.returns} onChange={e => set('returns', e.target.value)} style={{minHeight:'60px'}} />
                        </div>
                    </div>

                    {/* Azioni */}
                    <div style={{display:'flex', gap:'12px', justifyContent:'flex-end'}}>
                        <button type="button" className="btn btn-secondary" onClick={onCancel} style={{padding:'16px 30px'}}>← Annulla</button>
                        <button type="submit" className="btn btn-primary" style={{padding:'16px 40px', fontSize:'1.05rem'}}>
                            💾 {editProduct ? 'Aggiorna Prodotto' : 'Salva Prodotto'}
                        </button>
                    </div>
                </form>
            );
        }

        // ============================================
        // ADMIN PANEL COMPONENT
        // ============================================
        function AdminPanel({ onLogout, allProducts, onSaveProduct, onDeleteProduct, navItems, onSaveNavItems }) {
            const [tab, setTab] = React.useState('products');  // products | navigation
            const [view, setView] = React.useState('list'); // list | add | edit
            const [editProduct, setEditProduct] = React.useState(null);

            const handleEdit = (product) => {
                setEditProduct(product);
                setView('edit');
            };

            const handleSave = (product) => {
                onSaveProduct(product);
                setView('list');
                setEditProduct(null);
            };

            const handleDelete = (id) => {
                if (confirm('Sei sicuro di voler eliminare questo prodotto?')) {
                    onDeleteProduct(id);
                }
            };

            const categoryCounts = {};
            allProducts.forEach(p => {
                categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
            });

            return (
                <div className="page active">
                    <div className="admin-panel">
                        {/* Header */}
                        <div className="admin-header">
                            <h1>⚙️ Pannello Admin</h1>
                            <div className="admin-header-actions">
                                {tab === 'products' && view !== 'list' && (
                                    <button className="btn btn-secondary" onClick={() => { setView('list'); setEditProduct(null); }} style={{padding:'12px 20px'}}>
                                        ← Lista Prodotti
                                    </button>
                                )}
                                {tab === 'products' && view === 'list' && (
                                    <button className="btn btn-primary" onClick={() => setView('add')} style={{padding:'12px 24px'}}>
                                        ➕ Nuovo Prodotto
                                    </button>
                                )}
                                <button className="admin-btn-sm danger" onClick={onLogout}>🚪 Logout</button>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="admin-tabs">
                            <button className={`admin-tab ${tab === 'products' ? 'active' : ''}`} onClick={() => { setTab('products'); setView('list'); }}>
                                🛍️ Prodotti
                            </button>
                            <button className={`admin-tab ${tab === 'navigation' ? 'active' : ''}`} onClick={() => setTab('navigation')}>
                                🧭 Navigazione
                            </button>
                        </div>

                        {/* TAB: PRODUCTS */}
                        {tab === 'products' && (
                            <>
                                {view === 'list' && (
                                    <>
                                        <div className="admin-stats">
                                            <div className="admin-stat-card">
                                                <div className="number">{allProducts.length}</div>
                                                <div className="label">Prodotti totali</div>
                                            </div>
                                            <div className="admin-stat-card">
                                                <div className="number">{Object.keys(categoryCounts).length}</div>
                                                <div className="label">Categorie</div>
                                            </div>
                                            <div className="admin-stat-card">
                                                <div className="number">{allProducts.filter(p => p.badge === 'New').length}</div>
                                                <div className="label">Nuovi</div>
                                            </div>
                                            <div className="admin-stat-card">
                                                <div className="number">{allProducts.filter(p => p.oldPrice).length}</div>
                                                <div className="label">In offerta</div>
                                            </div>
                                        </div>

                                        <div className="admin-products-list">
                                            {allProducts.map(p => (
                                                <div key={p.id} className="admin-product-row">
                                                    <img src={normalizePath(p.image)} alt={p.name} />
                                                    <div>
                                                        <div className="name">{p.name}</div>
                                                        <div className="category">{p.category || '—'}</div>
                                                    </div>
                                                    <div className="price">€{p.price}</div>
                                                    <div className="badge-col">{p.badge || '—'}</div>
                                                    <div className="actions">
                                                        <button className="admin-btn-sm" onClick={() => handleEdit(p)}>✏️</button>
                                                        <button className="admin-btn-sm danger" onClick={() => handleDelete(p.id)}>🗑️</button>
                                                    </div>
                                                </div>
                                            ))}
                                            {allProducts.length === 0 && (
                                                <div style={{textAlign:'center', padding:'40px', color:'var(--text-muted)'}}>
                                                    Nessun prodotto. Clicca "Nuovo Prodotto" per iniziare.
                                                </div>
                                            )}
                                        </div>
                                    </>
                                )}

                                {view === 'add' && (
                                    <AddProductForm onSave={handleSave} onCancel={() => setView('list')} />
                                )}

                                {view === 'edit' && editProduct && (
                                    <AddProductForm onSave={handleSave} onCancel={() => { setView('list'); setEditProduct(null); }} editProduct={editProduct} />
                                )}
                            </>
                        )}

                        {/* TAB: NAVIGATION */}
                        {tab === 'navigation' && (
                            <NavEditor navItems={navItems} onSave={onSaveNavItems} />
                        )}
                    </div>
                </div>
            );
        }

        // ============================================
        // FOOTER COMPONENT
        // ============================================
        function Footer({ onAdminClick }) {
            return (
                <footer className="footer">
                    <div className="footer-content">
                        <div className="footer-section">
                            <h4>AITYCONS</h4>
                            <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>I migliori prodotti tech del momento.</p>
                        </div>
                        <div className="footer-section">
                            <h4>Navigazione</h4>
                            <ul>
                                <li><a href="#">Home</a></li>
                                <li><a href="#">Prodotti</a></li>
                                <li><a href="#">Carrello</a></li>
                                <li><a href="#">Wishlist</a></li>
                            </ul>
                        </div>
                        <div className="footer-section">
                            <h4>Assistenza</h4>
                            <ul>
                                <li><a href="#">Contatti</a></li>
                                <li><a href="#">FAQ</a></li>
                                <li><a href="#">Spedizioni</a></li>
                                <li><a href="#">Resi</a></li>
                            </ul>
                        </div>
                        <div className="footer-section">
                            <h4>Legale</h4>
                            <ul>
                                <li><a href="#">Privacy Policy</a></li>
                                <li><a href="#">Termini di Servizio</a></li>
                                <li><a href="#">Cookie Policy</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>© 2026 AITYCONS. Tutti i diritti riservati. {onAdminClick && <span onClick={onAdminClick} style={{cursor:'pointer', color:'var(--text-muted)', fontSize:'0.75rem', marginLeft:'10px', opacity:0.4}}>⚙️</span>}</p>
                    </div>
                </footer>
            );
        }

        // ============================================
        // MAIN APP COMPONENT
        // ============================================
        function App() {
            // State
            const [currentPage, setCurrentPage] = React.useState('home');
            const [selectedProductId, setSelectedProductId] = React.useState(null);
            const [cart, setCart] = React.useState([]);
            const [wishlist, setWishlist] = React.useState([]);
            const [searchTerm, setSearchTerm] = React.useState('');
            const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

            // Admin state
            const [isAdmin, setIsAdmin] = React.useState(false);
            const [customProducts, setCustomProducts] = React.useState(() => {
                try {
                    const saved = localStorage.getItem('aitycons_custom_products');
                    return saved ? JSON.parse(saved) : [];
                } catch { return []; }
            });

            // Nav items state (loaded from localStorage, fallback to defaultNavItems)
            const [navItems, setNavItems] = React.useState(() => {
                try {
                    const saved = localStorage.getItem('aitycons_nav_items');
                    return saved ? JSON.parse(saved) : defaultNavItems;
                } catch { return defaultNavItems; }
            });

            const saveNavItems = (updated) => {
                setNavItems(updated);
                localStorage.setItem('aitycons_nav_items', JSON.stringify(updated));
            };

            // Merge default + custom products
            const allProducts = [...products, ...customProducts];

            // Save custom products to localStorage
            const saveCustomProducts = (updated) => {
                setCustomProducts(updated);
                localStorage.setItem('aitycons_custom_products', JSON.stringify(updated));
            };

            // Admin: save product (add or edit)
            const handleSaveProduct = (product) => {
                const existingCustom = customProducts.find(p => p.id === product.id);
                if (existingCustom) {
                    // Edit existing custom product
                    const updated = customProducts.map(p => p.id === product.id ? {...product, inStock: true} : p);
                    saveCustomProducts(updated);
                } else {
                    // New product
                    const newProduct = { ...product, inStock: true };
                    saveCustomProducts([...customProducts, newProduct]);
                }
            };

            // Admin: delete product
            const handleDeleteProduct = (id) => {
                const isDefault = products.some(p => p.id === id);
                if (isDefault) {
                    alert('Non puoi eliminare un prodotto predefinito.');
                    return;
                }
                const updated = customProducts.filter(p => p.id !== id);
                saveCustomProducts(updated);
            };

            // Navigate to product detail
            const goToProduct = (productId) => {
                setSelectedProductId(productId);
                setCurrentPage('product-detail');
                window.scrollTo(0, 0);
            };

            // Filter products based on search
            const filteredProducts = allProducts.filter(product =>
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase())
            );

            // Cart functions
            const addToCart = (product) => {
                setCart(prev => {
                    const existing = prev.find(item => item.id === product.id);
                    if (existing) {
                        return prev.map(item =>
                            item.id === product.id ? {...item, quantity: item.quantity + 1} : item
                        );
                    }
                    return [...prev, {...product, quantity: 1}];
                });
            };

            const updateCartQuantity = (id, quantity) => {
                if (quantity <= 0) {
                    setCart(prev => prev.filter(item => item.id !== id));
                } else {
                    setCart(prev => prev.map(item =>
                        item.id === id ? {...item, quantity} : item
                    ));
                }
            };

            const removeFromCart = (id) => {
                setCart(prev => prev.filter(item => item.id !== id));
            };

            const clearCart = () => {
                if (confirm('Sei sicuro di voler svuotare il carrello?')) {
                    setCart([]);
                }
            };

            // Wishlist functions
            const toggleWishlist = (id) => {
                setWishlist(prev =>
                    prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
                );
            };

            // Render pages
            const renderPage = () => {
                switch(currentPage) {
                    case 'admin-login':
                        return <AdminLogin onLogin={(success) => { if(success) { setIsAdmin(true); setCurrentPage('admin'); } }} />;
                    case 'admin':
                        if (!isAdmin) return <AdminLogin onLogin={(success) => { if(success) { setIsAdmin(true); setCurrentPage('admin'); } }} />;
                        return (
                            <AdminPanel
                                onLogout={() => { setIsAdmin(false); setCurrentPage('home'); }}
                                allProducts={allProducts}
                                onSaveProduct={handleSaveProduct}
                                onDeleteProduct={handleDeleteProduct}
                                navItems={navItems}
                                onSaveNavItems={saveNavItems}
                            />
                        );
                    case 'product-detail':
                        const selectedProduct = allProducts.find(p => p.id === selectedProductId);
                        if (!selectedProduct) return null;
                        return (
                            <ProductDetail
                                product={selectedProduct}
                                onAddToCart={addToCart}
                                onToggleWishlist={toggleWishlist}
                                isWishlisted={wishlist.includes(selectedProductId)}
                                onBack={() => setCurrentPage('products')}
                            />
                        );
                    case 'cart':
                        return (
                            <CartPage 
                                cart={cart}
                                onUpdateQuantity={updateCartQuantity}
                                onRemove={removeFromCart}
                                onClearCart={clearCart}
                                onCheckout={() => setCurrentPage('products')}
                            />
                        );
                    case 'wishlist':
                        return (
                            <WishlistPage
                                wishlist={wishlist}
                                products={allProducts}
                                onAddToCart={addToCart}
                                onToggleWishlist={toggleWishlist}
                                onViewProduct={goToProduct}
                            />
                        );
                    case 'info':
                        return <InfoPage />;
                    case 'products':
                        return (
                            <div className="page active">
                                <div className="container">
                                    <div className="page-header">
                                        <h1 className="page-title">🛍️ Tutti i Prodotti</h1>
                                        <p className="page-subtitle">{filteredProducts.length} prodotti disponibili</p>
                                    </div>
                                    <div className="products-section">
                                        <div className="products-header">
                                            <h2 className="products-title">I Nostri Prodotti</h2>
                                            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                                        </div>
                                        <ProductGrid
                                            products={filteredProducts}
                                            onAddToCart={addToCart}
                                            onToggleWishlist={toggleWishlist}
                                            wishlist={wishlist}
                                            onViewProduct={goToProduct}
                                        />
                                    </div>
                                </div>
                            </div>
                        );
                    default: // home
                        return (
                            <div className="page active">
                                {/* Products */}
                                <div className="container">
                                    <div className="products-section">
                                        <div className="products-header">
                                            <h2 className="products-title">🛍️ Prodotti in Evidenza</h2>
                                        </div>
                                        <ProductGrid
                                            products={filteredProducts.slice(0, 6)}
                                            onAddToCart={addToCart}
                                            onToggleWishlist={toggleWishlist}
                                            wishlist={wishlist}
                                            onViewProduct={goToProduct}
                                        />
                                        <div style={{textAlign: 'center', marginTop: '40px'}}>
                                            <button className="btn btn-primary" onClick={() => setCurrentPage('products')} style={{padding: '16px 40px', fontSize: '1.1rem'}}>
                                                🛍️ Vedi Tutti i Prodotti
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                }
            };

            return (
                <div className="app">
                    <Navbar
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
                        wishlistCount={wishlist.length}
                        onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
                        mobileMenuOpen={mobileMenuOpen}
                        navItems={navItems}
                    />

                    <MobileMenu
                        isOpen={mobileMenuOpen}
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        wishlistCount={wishlist.length}
                        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        navItems={navItems}
                    />

                    <main>
                        {renderPage()}
                    </main>

                    <Footer onAdminClick={() => setCurrentPage(isAdmin ? 'admin' : 'admin-login')} />
                </div>
            );
        }

export default App
