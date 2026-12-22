import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

// Three categories with six unique house plants each
const plantsArray = [
    {
        category: "Air Purifying Plants",
        plants: [
            {
                name: "Snake Plant",
                image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
                description: "Produces oxygen at night, improving air quality.",
                cost: "$15"
            },
            {
                name: "Spider Plant",
                image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
                description: "Filters formaldehyde and xylene from the air.",
                cost: "$12"
            },
            {
                name: "Peace Lily",
                image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg",
                description: "Removes mold spores and purifies the air.",
                cost: "$18"
            },
            {
                name: "Boston Fern",
                image: "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg",
                description: "Adds humidity to the air and removes toxins.",
                cost: "$20"
            },
            {
                name: "Rubber Plant",
                image: "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg",
                description: "Easy to care for and effective at removing toxins.",
                cost: "$17"
            },
            {
                name: "Aloe Vera",
                image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
                description: "Purifies the air and has healing properties for skin.",
                cost: "$14"
            },
        ]
    },
    {
        category: "Aromatic Fragrant Plants",
        plants: [
            {
                name: "Lavender",
                image: "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                description: "Calming scent, used in aromatherapy.",
                cost: "$20"
            },
            {
                name: "Jasmine",
                image: "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                description: "Sweet fragrance, promotes relaxation.",
                cost: "$18"
            },
            {
                name: "Rosemary",
                image: "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg",
                description: "Invigorating scent, often used in cooking.",
                cost: "$15"
            },
            {
                name: "Mint",
                image: "https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg",
                description: "Refreshing aroma, used in teas and cooking.",
                cost: "$12"
            },
            {
                name: "Lemon Balm",
                image: "https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg",
                description: "Citrusy scent, relieves stress and promotes sleep.",
                cost: "$14"
            },
            {
                name: "Hyacinth",
                image: "https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg",
                description: "Hyacinth is a beautiful flowering plant known for its fragrance.",
                cost: "$22"
            },
        ]
    },
    {
        category: "Medicinal Plants",
        plants: [
            {
                name: "Echinacea",
                image: "https://cdn.pixabay.com/photo/2014/12/05/03/53/echinacea-557477_1280.jpg",
                description: "Boosts immune system, helps fight colds.",
                cost: "$16"
            },
            {
                name: "Peppermint",
                image: "https://cdn.pixabay.com/photo/2017/07/12/12/23/peppermint-2496773_1280.jpg",
                description: "Relieves digestive issues and headaches.",
                cost: "$13"
            },
            {
                name: "Chamomile",
                image: "https://cdn.pixabay.com/photo/2016/08/19/19/48/flowers-1606041_1280.jpg",
                description: "Soothes anxiety and promotes sleep.",
                cost: "$15"
            },
            {
                name: "Calendula",
                image: "https://cdn.pixabay.com/photo/2019/07/15/18/28/flowers-4340127_1280.jpg",
                description: "Heals wounds and soothes skin irritations.",
                cost: "$12"
            },
            {
                name: "Oregano",
                image: "https://cdn.pixabay.com/photo/2015/05/30/21/20/oregano-790702_1280.jpg",
                description: "Aromatic herb with antioxidant properties.",
                cost: "$10"
            },
            {
                name: "Basil",
                image: "https://cdn.pixabay.com/photo/2016/07/24/20/48/tulsi-1539181_1280.jpg",
                description: "Supports digestion, also used in cooking.",
                cost: "$9"
            },
        ]
    },
];

function ProductList({ onHomeClick }) {
    const [showCart, setShowCart] = useState(false);
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);

    // Total number of plants in the cart, shown on the cart icon
    const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    // A button stays disabled as long as its plant is in the cart
    const isInCart = (name) => cartItems.some((item) => item.name === name);

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
    };

    const handleHomeClick = (e) => {
        e.preventDefault();
        setShowCart(false);
        onHomeClick();
    };

    const handlePlantsClick = (e) => {
        e.preventDefault();
        setShowCart(false);
    };

    const handleCartClick = (e) => {
        e.preventDefault();
        setShowCart(true);
    };

    return (
        <div>
            <nav className="navbar">
                <a href="#home" className="brand" onClick={handleHomeClick}>
                    <img src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png" alt="Paradise Nursery logo" />
                    <span>
                        <strong>Paradise Nursery</strong>
                        <i>Where Green Meets Serenity</i>
                    </span>
                </a>
                <div className="nav-links">
                    <a href="#home" onClick={handleHomeClick}>Home</a>
                    <a href="#plants" onClick={handlePlantsClick}>Plants</a>
                    <a href="#cart" className="cart-link" onClick={handleCartClick} aria-label="Cart">
                        <span>Cart</span>
                        <svg viewBox="0 0 256 256" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="80" cy="216" r="12" />
                            <circle cx="184" cy="216" r="12" />
                            <path d="M42.3 72H221.7l-26.4 92.4A16 16 0 0 1 179.9 176H84.1a16 16 0 0 1-15.4-11.6L32.5 37.8A8 8 0 0 0 24.8 32H8" />
                        </svg>
                        <span className="cart-count">{totalQuantity}</span>
                    </a>
                </div>
            </nav>

            {!showCart ? (
                <div className="product-grid">
                    {plantsArray.map((group) => (
                        <section key={group.category}>
                            <h2 className="category-title">{group.category}</h2>
                            <div className="product-list">
                                {group.plants.map((plant) => (
                                    <div className="product-card" key={plant.name}>
                                        <img className="product-image" src={plant.image} alt={plant.name} />
                                        <h3 className="product-title">{plant.name}</h3>
                                        <p>{plant.description}</p>
                                        <p className="product-price">{plant.cost}</p>
                                        <button
                                            className={`product-button ${isInCart(plant.name) ? 'added-to-cart' : ''}`}
                                            onClick={() => handleAddToCart(plant)}
                                            disabled={isInCart(plant.name)}
                                        >
                                            {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            ) : (
                <CartItem onContinueShopping={() => setShowCart(false)} />
            )}
        </div>
    );
}

export default ProductList;
