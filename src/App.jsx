import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Search } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import garrafaM from './assets/garrafa-M-removebg-preview.png'
import garrafaF from './assets/garrafa-F-removebg-preview.png'
import garrafaMJpg from './assets/garrafa-M.jpg'
import guardaroupa from './assets/guarda_roupa-removebg-preview.png'
import guardaroupaJpg from './assets/guardaroupa.jpg'
import './App.css'

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [scrollY, setScrollY] = useState(0)
  const [cartItems, setCartItems] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [checkoutData, setCheckoutData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    paymentMethod: 'credit'
  })

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(item => item.id === product.id)
      if (existingItem) {
        return prevItems.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        return [...prevItems, { ...product, quantity: 1 }]
      }
    })
    
    // Animação de sucesso
    const notification = document.createElement('div')
    notification.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce'
    notification.textContent = `${product.name} adicionado ao carrinho!`
    document.body.appendChild(notification)
    
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 3000)
  }

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId)
    } else {
      setCartItems(prevItems => 
        prevItems.map(item => 
          item.id === productId 
            ? { ...item, quantity: newQuantity }
            : item
        )
      )
    }
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace('A partir de R$ ', '').replace('.', '').replace(',', '.'))
      return total + (price * item.quantity)
    }, 0)
  }

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const products = [
    {
      id: 'garrafa',
      name: 'Garrafa Premium',
      subtitle: 'Sustentabilidade, design e tecnologia.',
      description: 'Uma garrafa inteligente que combina design moderno com tecnologia avançada para manter suas bebidas na temperatura ideal.',
      price: 'A partir de R$ 299',
      images: [garrafaM, garrafaF],
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      textGradient: 'from-blue-400 to-cyan-300'
    },
    {
      id: 'guardaroupa',
      name: 'Guarda-Roupa Design',
      subtitle: 'Organização, modernidade e qualidade.',
      description: 'Um guarda-roupa futurista que redefine a organização pessoal com design inovador e tecnologia inteligente.',
      price: 'A partir de R$ 2.999',
      images: [guardaroupa],
      gradient: 'from-purple-500 via-pink-500 to-rose-500',
      textGradient: 'from-purple-400 to-pink-300'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E0BBE4] via-[#957DAD] to-[#D291BC] text-white overflow-x-hidden">
      {/* Header Navigation */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-xl z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <motion.div 
                className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
              >
                Letalker
              </motion.div>
              <div className="hidden md:flex space-x-6">
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Produtos</a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Suporte</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Search className="w-5 h-5 text-gray-300 cursor-pointer hover:text-white transition-colors duration-300" />
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.1 }} 
                whileTap={{ scale: 0.9 }} 
                className="relative cursor-pointer"
                onClick={() => setShowCart(true)}
              >
                <ShoppingBag className="w-5 h-5 text-gray-300 hover:text-white transition-colors duration-300" />
                {cartItems.length > 0 && (
                  <motion.span 
                    className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  >
                    {cartItems.reduce((total, item) => total + item.quantity, 0)}
                  </motion.span>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#E0BBE4] via-[#957DAD] to-[#D291BC]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#E0BBE4]/20 via-transparent to-[#D291BC]/20"></div>
        
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-bold mb-8"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          >
            <span className="bg-gradient-to-r from-blue-400 via-cyan-500 to-teal-400 bg-clip-text text-transparent">
              Inovação
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-500 to-teal-400 bg-clip-text text-transparent">
              em cada detalhe.
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-xl md:text-3xl text-gray-300 mb-16 max-w-4xl mx-auto"
            style={{ transform: `translateY(${scrollY * 0.05}px)` }}
          >
            Descubra produtos que transformam o seu dia a dia com tecnologia de ponta.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          >
            <Button className="bg-gradient-to-r from-[#E0BBE4] to-[#D291BC] hover:from-[#957DAD] hover:to-[#D291BC] text-white px-12 py-4 text-lg rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl border-0">
              Explorar Produtos
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section className="relative px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-center mb-20 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
          >
            Nossa Linha de Produtos
          </motion.h2>
          
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="mb-32"
            >
              <div className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${product.gradient} p-12 md:p-20 text-center`}>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent"></div>
                
                <motion.h3 
                  className="relative text-5xl md:text-7xl font-bold text-white mb-6"
                  whileHover={{ scale: 1.05 }}
                >
                  {product.name}
                </motion.h3>
                <motion.p 
                  className="relative text-2xl md:text-3xl text-white/90 mb-8"
                  whileHover={{ scale: 1.02 }}
                >
                  {product.subtitle}
                </motion.p>
                <motion.p 
                  className="relative text-lg md:text-xl text-white/80 mb-12 max-w-3xl mx-auto"
                  whileHover={{ scale: 1.02 }}
                >
                  {product.description}
                </motion.p>
                
                {/* Product Images Showcase */}
                <div className="relative flex flex-wrap justify-center items-center gap-6 md:gap-12 mb-12">
                  {product.images.map((image, imgIndex) => (
                    <motion.div
                      key={imgIndex}
                      className="relative cursor-pointer magnetic-hover"
                      initial={{ opacity: 0, x: imgIndex % 2 === 0 ? -100 : 100, scale: 0.5 }}
                      whileInView={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ 
                        duration: 1, 
                        delay: 0.3 + imgIndex * 0.2,
                        type: "spring",
                        damping: 20
                      }}
                      whileHover={{ 
                        scale: 1.1, 
                        rotate: imgIndex % 2 === 0 ? -5 : 5,
                        z: 50
                      }}
                      whileTap={{ 
                        scale: 1.2,
                        rotate: 360,
                        transition: { duration: 0.6 }
                      }}
                      onClick={(e) => {
                        // Criar efeito ripple
                        const rect = e.currentTarget.getBoundingClientRect()
                        const ripple = document.createElement('div')
                        ripple.className = 'ripple-effect'
                        ripple.style.width = ripple.style.height = '20px'
                        ripple.style.left = (e.clientX - rect.left - 10) + 'px'
                        ripple.style.top = (e.clientY - rect.top - 10) + 'px'
                        e.currentTarget.appendChild(ripple)
                        
                        setTimeout(() => {
                          ripple.remove()
                        }, 600)

                        // Animação especial ao clicar na garrafa
                        if (product.id === 'garrafa') {
                          const element = document.getElementById(`product-${product.id}`)
                          if (element) {
                            element.classList.add('garrafa-special')
                            
                            // Adicionar sparkles
                            for (let i = 0; i < 4; i++) {
                              const sparkle = document.createElement('div')
                              sparkle.className = 'sparkle'
                              sparkle.style.left = Math.random() * 100 + '%'
                              sparkle.style.top = Math.random() * 100 + '%'
                              element.parentElement.appendChild(sparkle)
                              
                              setTimeout(() => {
                                sparkle.remove()
                              }, 1500)
                            }
                            
                            setTimeout(() => {
                              element.classList.remove('garrafa-special')
                            }, 1500)
                          }
                        }
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent blur-xl rounded-3xl glow-pulse"></div>
                      <img
                        id={`product-${product.id}`}
                        src={image}
                        alt={`${product.name} ${imgIndex + 1}`}
                        className="relative max-w-[150px] sm:max-w-xs h-auto object-contain drop-shadow-2xl rounded-2xl floating-element"
                      />
                    </motion.div>
                  ))}
                </div>
                
                <motion.div 
                  className="relative text-3xl md:text-4xl font-bold text-white mb-8"
                  whileHover={{ scale: 1.05 }}
                >
                  {product.price}
                </motion.div>
                <motion.div 
                  className="relative flex flex-col sm:flex-row gap-6 justify-center"
                  whileHover={{ scale: 1.02 }}
                >
                  <Button 
                    className="bg-white text-black hover:bg-gray-100 px-12 py-4 text-xl rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                    onClick={() => setSelectedProduct(product)}
                  >
                    Ver Detalhes
                  </Button>
                  <Button 
                    className="bg-black/20 backdrop-blur-sm text-white border border-white/30 hover:bg-white/10 px-12 py-4 text-xl rounded-full transition-all duration-300 hover:scale-105"
                    onClick={() => addToCart(product)}
                  >
                    Comprar Agora
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ 
                type: "spring", 
                damping: 25, 
                stiffness: 300 
              }}
              className="bg-gradient-to-br from-gray-900 to-black rounded-3xl max-w-6xl w-full max-h-[95vh] overflow-y-auto shadow-2xl border border-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <motion.button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-6 right-6 z-10 p-3 bg-gray-800/80 backdrop-blur-md rounded-full hover:bg-gray-700/80 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="w-6 h-6 text-white" />
                </motion.button>
                
                {/* Header Section */}
                <div className={`bg-gradient-to-br ${selectedProduct.gradient} p-12 md:p-20 text-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent"></div>
                  
                  <motion.h2 
                    className="relative text-5xl md:text-7xl font-bold text-white mb-6"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                  >
                    {selectedProduct.name}
                  </motion.h2>
                  <motion.p 
                    className="relative text-2xl md:text-3xl text-white/90 mb-8"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                  >
                    {selectedProduct.subtitle}
                  </motion.p>
                  
                  {/* Product Images in Modal */}
                  <motion.div 
                    className="relative flex justify-center items-center space-x-12 mb-12"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6, duration: 1, type: "spring" }}
                  >
                    {selectedProduct.images.map((image, imgIndex) => (
                      <motion.div
                        key={imgIndex}
                        className="relative"
                        whileHover={{ 
                          scale: 1.1, 
                          rotate: imgIndex % 2 === 0 ? -5 : 5 
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent blur-xl rounded-3xl"></div>
                        <img
                          src={image}
                          alt={`${selectedProduct.name} ${imgIndex + 1}`}
                          className="relative max-w-sm h-auto object-contain drop-shadow-2xl rounded-2xl"
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                  
                  <motion.p 
                    className="relative text-lg md:text-xl text-white/80 mb-8 max-w-3xl mx-auto"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0, duration: 0.8 }}
                  >
                    {selectedProduct.description}
                  </motion.p>
                  
                  <motion.div 
                    className="relative text-3xl md:text-4xl font-bold text-white mb-8"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4, duration: 0.8 }}
                  >
                    {selectedProduct.price}
                  </motion.div>
                  
                  <motion.div 
                    className="flex flex-col sm:flex-row gap-6 justify-center"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.8, duration: 0.8 }}
                  >
                    <Button 
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-4 text-xl rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl border-0"
                      onClick={() => addToCart(selectedProduct)}
                    >
                      Comprar Agora
                    </Button>
                    <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white px-12 py-4 text-xl rounded-full transition-all duration-300 hover:scale-105">
                      Saiba Mais
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Modal */}
      <AnimatePresence>
        {showCart && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setShowCart(false)}
          >
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-gradient-to-br from-gray-900 to-black rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-3xl font-bold text-white">Carrinho de Compras</h2>
                  <motion.button
                    onClick={() => setShowCart(false)}
                    className="p-3 bg-gray-800/80 backdrop-blur-md rounded-full hover:bg-gray-700/80 transition-all duration-300"
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="w-6 h-6 text-white" />
                  </motion.button>
                </div>

                {cartItems.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingBag className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                    <p className="text-xl text-gray-400">Seu carrinho está vazio</p>
                    <p className="text-gray-500 mt-2">Adicione alguns produtos incríveis!</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-6 mb-8">
                      {cartItems.map((item, index) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center space-x-4 p-4 bg-gray-800/50 rounded-2xl"
                        >
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className="w-16 h-16 object-contain rounded-lg"
                          />
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                            <p className="text-gray-400">{item.price}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <motion.button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white hover:bg-gray-600 transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              -
                            </motion.button>
                            <span className="text-white font-semibold w-8 text-center">{item.quantity}</span>
                            <motion.button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white hover:bg-gray-600 transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              +
                            </motion.button>
                          </div>
                          <motion.button
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 text-red-400 hover:text-red-300 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <X className="w-5 h-5" />
                          </motion.button>
                        </motion.div>
                      ))}
                    </div>

                    <div className="border-t border-gray-700 pt-6">
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-2xl font-bold text-white">Total:</span>
                        <span className="text-2xl font-bold text-green-400">
                          R$ {getTotalPrice().toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                      <motion.div className="space-y-4">
                        <Button 
                          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-4 text-xl rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl border-0"
                          onClick={() => {
                            setShowCart(false)
                            setShowCheckout(true)
                          }}
                        >
                          Finalizar Compra
                        </Button>
                        <Button 
                          variant="outline" 
                          className="w-full border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white py-4 text-xl rounded-full transition-all duration-300 hover:scale-105"
                          onClick={() => setShowCart(false)}
                        >
                          Continuar Comprando
                        </Button>
                      </motion.div>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {showCheckout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setShowCheckout(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-gradient-to-br from-gray-900 to-black rounded-3xl max-w-4xl w-full max-h-[95vh] overflow-y-auto shadow-2xl border border-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-3xl font-bold text-white">Finalizar Compra</h2>
                  <motion.button
                    onClick={() => setShowCheckout(false)}
                    className="p-3 bg-gray-800/80 backdrop-blur-md rounded-full hover:bg-gray-700/80 transition-all duration-300"
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="w-6 h-6 text-white" />
                  </motion.button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Formulário de Dados */}
                  <div className="space-y-6">
                    <h3 className="text-2xl font-semibold text-white mb-4">Dados de Entrega</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-gray-300 mb-2">Nome Completo</label>
                        <input
                          type="text"
                          className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                          placeholder="Seu nome completo"
                          value={checkoutData.name}
                          onChange={(e) => setCheckoutData({...checkoutData, name: e.target.value})}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 mb-2">E-mail</label>
                        <input
                          type="email"
                          className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                          placeholder="seu@email.com"
                          value={checkoutData.email}
                          onChange={(e) => setCheckoutData({...checkoutData, email: e.target.value})}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 mb-2">Telefone</label>
                        <input
                          type="tel"
                          className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                          placeholder="(11) 99999-9999"
                          value={checkoutData.phone}
                          onChange={(e) => setCheckoutData({...checkoutData, phone: e.target.value})}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 mb-2">Endereço</label>
                        <input
                          type="text"
                          className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                          placeholder="Rua, número, complemento"
                          value={checkoutData.address}
                          onChange={(e) => setCheckoutData({...checkoutData, address: e.target.value})}
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-300 mb-2">Cidade</label>
                          <input
                            type="text"
                            className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                            placeholder="Sua cidade"
                            value={checkoutData.city}
                            onChange={(e) => setCheckoutData({...checkoutData, city: e.target.value})}
                          />
                        </div>
                        <div>
                          <label className="block text-gray-300 mb-2">Estado</label>
                          <select
                            className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                            value={checkoutData.state}
                            onChange={(e) => setCheckoutData({...checkoutData, state: e.target.value})}
                          >
                            <option value="">Selecione</option>
                            <option value="SP">São Paulo</option>
                            <option value="RJ">Rio de Janeiro</option>
                            <option value="MG">Minas Gerais</option>
                            <option value="RS">Rio Grande do Sul</option>
                            <option value="PR">Paraná</option>
                            <option value="SC">Santa Catarina</option>
                            <option value="GO">Goiás</option>
                            <option value="MT">Mato Grosso</option>
                            <option value="DF">Distrito Federal</option>
                            <option value="ES">Espírito Santo</option>
                            <option value="BA">Bahia</option>
                            <option value="PE">Pernambuco</option>
                            <option value="CE">Ceará</option>
                            <option value="PB">Paraíba</option>
                            <option value="RN">Rio Grande do Norte</option>
                            <option value="AL">Alagoas</option>
                            <option value="SE">Sergipe</option>
                            <option value="PI">Piauí</option>
                            <option value="MA">Maranhão</option>
                            <option value="TO">Tocantins</option>
                            <option value="PA">Pará</option>
                            <option value="AM">Amazonas</option>
                            <option value="RR">Roraima</option>
                            <option value="AP">Amapá</option>
                            <option value="AC">Acre</option>
                            <option value="RO">Rondônia</option>
                            <option value="MS">Mato Grosso do Sul</option>
                          </select>
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 mb-2">CEP</label>
                        <input
                          type="text"
                          className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                          placeholder="00000-000"
                          value={checkoutData.zipCode}
                          onChange={(e) => setCheckoutData({...checkoutData, zipCode: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-xl font-semibold text-white">Forma de Pagamento</h4>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-3 cursor-pointer">
                          <input
                            type="radio"
                            name="payment"
                            value="credit"
                            checked={checkoutData.paymentMethod === 'credit'}
                            onChange={(e) => setCheckoutData({...checkoutData, paymentMethod: e.target.value})}
                            className="text-blue-500"
                          />
                          <span className="text-gray-300">Cartão de Crédito</span>
                        </label>
                        <label className="flex items-center space-x-3 cursor-pointer">
                          <input
                            type="radio"
                            name="payment"
                            value="debit"
                            checked={checkoutData.paymentMethod === 'debit'}
                            onChange={(e) => setCheckoutData({...checkoutData, paymentMethod: e.target.value})}
                            className="text-blue-500"
                          />
                          <span className="text-gray-300">Cartão de Débito</span>
                        </label>
                        <label className="flex items-center space-x-3 cursor-pointer">
                          <input
                            type="radio"
                            name="payment"
                            value="pix"
                            checked={checkoutData.paymentMethod === 'pix'}
                            onChange={(e) => setCheckoutData({...checkoutData, paymentMethod: e.target.value})}
                            className="text-blue-500"
                          />
                          <span className="text-gray-300">PIX</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Resumo do Pedido */}
                  <div className="space-y-6">
                    <h3 className="text-2xl font-semibold text-white mb-4">Resumo do Pedido</h3>
                    
                    <div className="bg-gray-800/50 rounded-2xl p-6 space-y-4">
                      {cartItems.map((item, index) => (
                        <div key={item.id} className="flex items-center space-x-4">
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className="w-16 h-16 object-contain rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="text-white font-semibold">{item.name}</h4>
                            <p className="text-gray-400">Quantidade: {item.quantity}</p>
                          </div>
                          <div className="text-white font-semibold">
                            R$ {(parseFloat(item.price.replace('A partir de R$ ', '').replace('.', '').replace(',', '.')) * item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Cálculo de Frete */}
                    <div className="bg-gray-800/50 rounded-2xl p-6 space-y-4">
                      <h4 className="text-xl font-semibold text-white">Entrega</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-gray-300">
                          <span>Frete:</span>
                          <span>R$ 15,90</span>
                        </div>
                        <div className="flex justify-between text-green-400">
                          <span>Tempo de entrega:</span>
                          <span>3-5 dias úteis</span>
                        </div>
                        <div className="flex justify-between text-blue-400">
                          <span>Transportadora:</span>
                          <span>Correios</span>
                        </div>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="bg-gray-800/50 rounded-2xl p-6">
                      <div className="space-y-2">
                        <div className="flex justify-between text-gray-300">
                          <span>Subtotal:</span>
                          <span>R$ {getTotalPrice().toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div className="flex justify-between text-gray-300">
                          <span>Frete:</span>
                          <span>R$ 15,90</span>
                        </div>
                        <div className="border-t border-gray-700 pt-2">
                          <div className="flex justify-between text-2xl font-bold text-green-400">
                            <span>Total:</span>
                            <span>R$ {(getTotalPrice() + 15.90).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button 
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-4 text-xl rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl border-0"
                      onClick={() => {
                        // Simular processamento do pedido
                        alert(`Pedido confirmado! 🎉\n\nObrigado ${checkoutData.name || 'Cliente'}!\nSeu pedido será entregue em 3-5 dias úteis no endereço informado.\n\nTotal: R$ ${(getTotalPrice() + 15.90).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}\nForma de pagamento: ${checkoutData.paymentMethod === 'credit' ? 'Cartão de Crédito' : checkoutData.paymentMethod === 'debit' ? 'Cartão de Débito' : 'PIX'}`)
                        setShowCheckout(false)
                        setCartItems([])
                        setCheckoutData({
                          name: '',
                          email: '',
                          phone: '',
                          address: '',
                          city: '',
                          state: '',
                          zipCode: '',
                          paymentMethod: 'credit'
                        })
                      }}
                    >
                      Confirmar Pedido
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="relative bg-gradient-to-t from-gray-900 to-black py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-purple-900/10"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div 
            className="text-3xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Letalker
            </span>
          </motion.div>
          <motion.p 
            className="text-xl text-gray-400 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Inovação que transforma o seu dia a dia.
          </motion.p>
          <motion.div 
            className="flex justify-center space-x-8 text-gray-500"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a href="#" className="hover:text-white transition-colors duration-300">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Termos</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Suporte</a>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}

export default App

