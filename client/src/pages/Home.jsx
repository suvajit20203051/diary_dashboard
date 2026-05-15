import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import '../pages/Home.css';

const PRODUCTS = [
  {
    name: "Bengali Mishti Doi",
    emoji: "🍶",
    price: "₹120 / Pot",
    tag: "Traditional",
    desc: "Sweetened yogurt made with Bengal's finest milk and caramelized condensed milk",
    img: "https://images.pexels.com/photos/5946631/pexels-photo-5946631.jpeg"
  },
  {
    name: "Nolen Gur Rosogolla",
    emoji: "🍮",
    price: "₹240 / Box",
    tag: "Festival Special",
    desc: "Soft spongy Bengali sweets dipped in aromatic jaggery syrup",
    img: "https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg"
  },
  {
    name: "Pure Cow Ghee",
    emoji: "🥘",
    price: "₹950 / Bottle",
    tag: "Premium",
    desc: "Golden liquid gold from grass-fed cows rich in nutrients",
    img: "https://images.pexels.com/photos/5946083/pexels-photo-5946083.jpeg"
  },
  {
    name: "Fresh Paneer",
    emoji: "🧀",
    price: "₹180 / Block",
    tag: "Fresh Daily",
    desc: "Soft cottage cheese perfect for curries and Bengali sweets",
    img: "https://images.pexels.com/photos/6646031/pexels-photo-6646031.jpeg"
  },
  {
    name: "Rice Payesh",
    emoji: "🍚",
    price: "₹210 / Pack",
    tag: "Ready-to-Serve",
    desc: "Creamy Bengali rice pudding with milk and dry fruits",
    img: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg"
  },
  {
    name: "Pure Cow Milk",
    emoji: "🥛",
    price: "₹90 / Liter",
    tag: "Daily Essential",
    desc: "Fresh farm milk delivered directly from our dairy farms",
    img: "https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg"
  }
];

const FESTIVALS = [
  {
    title: "Durga Puja",
    image: "https://images.pexels.com/photos/8887055/pexels-photo-8887055.jpeg",
    desc: "Traditional Bengali sweets and bhog prepared using our premium dairy products"
  },
  {
    title: "Poila Boishakh",
    image: "https://images.pexels.com/photos/3184192/pexels-photo-3184192.jpeg",
    desc: "Celebrate Bengali New Year with authentic milk-based delicacies"
  },
  {
    title: "Govardhan Puja",
    image: "https://images.pexels.com/photos/144240/cow-animal-dairy-farm-144240.jpeg",
    desc: "Honoring sacred cows and divine traditions through dairy offerings"
  }
];

const HISTORY = [
  {
    year: "1500 BCE",
    event: "Ancient Vedic scriptures describe cows as sacred symbols of prosperity",
    icon: "🕉️"
  },
  {
    year: "1200 CE",
    event: "Bengal villages begin preparing traditional dairy sweets",
    icon: "🍮"
  },
  {
    year: "1924",
    event: "Bengal Heritage Dairy officially established",
    icon: "🏛️"
  },
  {
    year: "2026",
    event: "Modern farming meets heritage traditions",
    icon: "🌾"
  }
];

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="home-container">

      {/* HERO SECTION */}

      <motion.section
        className="hero-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="hero-overlay"></div>

        <div className="hero-content">

          <motion.div
            className="hero-text"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >

            <motion.p
              className="hero-subtitle"
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1 }}
            >
              From Bengal's Sacred Fields To Your Home
            </motion.p>

            <motion.h1
              className="hero-title"
              initial={{ x: -120, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.2 }}
            >
              Bengal Heritage <br />
              <span>Dairy</span>
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.4 }}
            >
              Est. 1924 | West Bengal
            </motion.p>

            <motion.p
              className="hero-tagline"
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.5 }}
            >
              Preserving ancient traditions and delivering pure nutrition
            </motion.p>

            <div className="hero-buttons">
              <Link to="/customer/daily-entry" className="btn btn-primary">
                Order Now
              </Link>

              <a href="#products" className="btn btn-secondary">
                Explore Products
              </a>
            </div>

            {/* COUNTER SECTION */}

            <div className="hero-stats">

              <motion.div
                className="stat"
                whileHover={{ scale: 1.08 }}
              >
                <h2>
                  <CountUp end={100} duration={4} />+
                </h2>
                <p>Years Heritage</p>
              </motion.div>

              <motion.div
                className="stat"
                whileHover={{ scale: 1.08 }}
              >
                <h2>
                  <CountUp end={50000} duration={4} separator="," />+
                </h2>
                <p>Happy Families</p>
              </motion.div>

              <motion.div
                className="stat"
                whileHover={{ scale: 1.08 }}
              >
                <h2>
                  <CountUp end={500} duration={4} />+
                </h2>
                <p>Premium Products</p>
              </motion.div>

            </div>
          </motion.div>

          {/* HERO IMAGE */}

          <motion.div
            className="hero-image"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.3 }}
          >
            <img
              src="https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg"
              alt="Bengal Dairy"
            />
          </motion.div>

        </div>
      </motion.section>

      {/* PRODUCTS SECTION */}

      <section id="products" className="products-section">

        <motion.h2
          className="section-title"
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          Our Premium Products
        </motion.h2>

        <div className="products-grid">

          {PRODUCTS.map((product, idx) => (

            <motion.div
              key={idx}
              className="product-card"
              whileHover={{ scale: 1.04 }}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >

              <div className="product-image">
                <img src={product.img} alt={product.name} />
                <span className="product-tag">
                  {product.tag}
                </span>
              </div>

              <div className="product-content">

                <p className="product-emoji">
                  {product.emoji}
                </p>

                <h3>{product.name}</h3>

                <p className="product-desc">
                  {product.desc}
                </p>

                <h4 className="product-price">
                  {product.price}
                </h4>

                <button className="btn btn-small">
                  Add to Cart
                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </section>

      {/* FESTIVAL SECTION */}

      <section className="festivals-section">

        <motion.h2
          className="section-title"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          Celebrations & Festivals
        </motion.h2>

        <div className="festivals-grid">

          {FESTIVALS.map((festival, idx) => (

            <motion.div
              key={idx}
              className="festival-card"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
            >

              <div className="festival-image">
                <img src={festival.image} alt={festival.title} />
              </div>

              <div className="festival-content">
                <h3>{festival.title}</h3>
                <p>{festival.desc}</p>
              </div>

            </motion.div>

          ))}

        </div>

      </section>

      {/* TIMELINE SECTION */}

      <section className="history-section">

        <motion.h2
          className="section-title"
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          Our Journey Through Time
        </motion.h2>

        <div className="timeline">

          {HISTORY.map((item, idx) => (

            <motion.div
              key={idx}
              className="timeline-item"
              initial={{
                opacity: 0,
                x: idx % 2 === 0 ? -120 : 120
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >

              <div className="timeline-content">

                <h3>{item.year}</h3>

                <div className="timeline-icon">
                  {item.icon}
                </div>

                <p>{item.event}</p>

              </div>

            </motion.div>

          ))}

        </div>

      </section>

      {/* CTA SECTION */}

      <motion.section
        className="cta-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >

        <motion.h2
          initial={{ y: -80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          Join Our Dairy Family
        </motion.h2>

        <motion.p
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
        >
          Experience the taste of tradition and the nutrition of purity
        </motion.p>

        <Link
          to="/customer/daily-entry"
          className="btn btn-primary"
        >
          Start Ordering Today
        </Link>

      </motion.section>

    </div>
  );
}