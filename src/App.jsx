import { useEffect, useRef, useState } from "react";
import ChatBotIcon from "./components/ChatbotIcon";
import ChatForm from "./components/ChatForm";
import ChatMessage from "./components/ChatMessage";
import "./index.css";
import {companyInfo} from "./companyInfo";

const App = () => {
  // Estados do chatbot
  const [chatHistory, setChatHistory] = useState([
    {
      hideInChat:true,
      role:"model",
      text:companyInfo
    }
  ]);
  const [showChatbot, setShowChatbot] = useState(false);
  const chatBodyRef = useRef(null);

  // Estados da página de cursos
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "Introdução à Programação Web",
      description: "Aprenda os fundamentos de HTML, CSS e JavaScript para criar suas primeiras páginas web.",
      category: "Tecnologia",
      duration: "20 horas",
      level: "Iniciante",
      isFree: true
    },
    {
      id: 2,
      title: "Marketing Digital Básico",
      description: "Conceitos essenciais de marketing digital para pequenos negócios e empreendedores.",
      category: "Marketing",
      duration: "15 horas",
      level: "Iniciante",
      isFree: true
    },
    {
      id: 3,
      title: "Excel para Negócios",
      description: "Domine fórmulas, tabelas dinâmicas e gráficos para análise de dados empresariais.",
      category: "Negócios",
      duration: "25 horas",
      level: "Intermediário",
      isFree: true
    },
    {
      id: 4,
      title: "Fotografia com Smartphone",
      description: "Técnicas profissionais de fotografia utilizando apenas seu celular.",
      category: "Criatividade",
      duration: "12 horas",
      level: "Iniciante",
      isFree: true
    },
    {
      id: 5,
      title: "Gestão Financeira Pessoal",
      description: "Aprenda a organizar suas finanças, investir e planejar seu futuro financeiro.",
      category: "Finanças",
      duration: "18 horas",
      level: "Iniciante",
      isFree: true
    },
    {
      id: 6,
      title: "Design Thinking",
      description: "Metodologia para solução criativa de problemas e inovação em projetos.",
      category: "Inovação",
      duration: "16 horas",
      level: "Intermediário",
      isFree: true
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["Todos", "Tecnologia", "Marketing", "Negócios", "Criatividade", "Finanças", "Inovação"];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === "Todos" || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Função do chatbot
  const generateBotResponse = async (history) => {
    const updateHistory = (text) => {
      setChatHistory(prev => [...prev.filter(msg => msg.text !== "Thinking...."), { role: "model", text }]);
    };

    const formattedHistory = history.map(({ role, text }) => ({ role, parts: [{ text }] }));

    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: formattedHistory })
    };

    try {
      const response = await fetch(import.meta.env.VITE_API_URL, requestOptions);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || "Something went wrong");

      const apiResponseText = data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g, "$1").trim();
      updateHistory(apiResponseText);
    } catch (error) {
      console.log(error);
      updateHistory("Desculpe, estou com dificuldades técnicas no momento. Como posso ajudar com os cursos do infoCotia?");
    }
  };

  // Auto-scroll no chat
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({ 
        top: chatBodyRef.current.scrollHeight, 
        behavior: "smooth" 
      });
    }
  }, [chatHistory]);

  const handleEnroll = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    if (course) {
      alert(`Inscrição realizada no curso ${course.title}`);
      // Aqui você implementaria a lógica real de inscrição
    }
  };

  return (
    <div className="app-container">
      {/* Header Principal */}
      <header className="main-header">
        <div className="header-content">
          <div className="logo-container">
            <h1 className="logo">infoCotia</h1>
            <p className="tagline">Cursos gratuitos para transformar seu futuro</p>
          </div>
          <nav className="main-nav">
            <ul>
              <li><a href="#home">Início</a></li>
              <li><a href="#courses">Cursos</a></li>
              <li><a href="#about">Sobre</a></li>
              <li><a href="#contact">Contato</a></li>
              <li><button className="login-btn">Entrar</button></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h2>Aprenda sem limites, <span className="highlight">gratuitamente</span></h2>
          <p>Conheça nossa plataforma de cursos online gratuitos e desenvolva novas habilidades com especialistas.</p>
          <button className="cta-button">Comece Agora</button>
        </div>
        <div className="hero-image">
          {/* Imagem ilustrativa - você pode adicionar uma imagem real aqui */}
          <div className="placeholder-image">🎓</div>
        </div>
      </section>

      {/* Cursos Section */}
      <section className="courses-section" id="courses">
        <div className="section-header">
          <h2>Nossos Cursos Gratuitos</h2>
          <p>Escolha entre diversas categorias e comece sua jornada de aprendizado</p>
        </div>

        {/* Filtros */}
        <div className="filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Buscar cursos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="material-symbols-rounded">search</span>
          </div>
          
          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Grid de Cursos */}
        <div className="courses-grid">
          {filteredCourses.map(course => (
            <div key={course.id} className="course-card">
              <div className="course-header">
                <span className="course-category">{course.category}</span>
                <span className="course-level">{course.level}</span>
              </div>
              <div className="course-content">
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="course-meta">
                  <span className="duration">⏱️ {course.duration}</span>
                  <span className="free-badge">GRATUITO</span>
                </div>
              </div>
              <button 
                className="enroll-btn"
                onClick={() => handleEnroll(course.id)}
              >
                Inscrever-se
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>infoCotia</h3>
            <p>Transformando vidas através da educação gratuita e acessível.</p>
          </div>
          <div className="footer-section">
            <h4>Links Rápidos</h4>
            <ul>
              <li><a href="#courses">Cursos</a></li>
              <li><a href="#about">Sobre nós</a></li>
              <li><a href="#contact">Contato</a></li>
              <li><a href="#privacy">Política de Privacidade</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contato</h4>
            <p>contato@infocotia.com</p>
            <p>(11) 99999-9999</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 infoCotia. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* Chatbot Component (mantido igual) */}
      <div className={`chatbot-container ${showChatbot ? "show-chatbot" : ""}`}>
        <button 
          onClick={() => setShowChatbot((prev) => !prev)} 
          id="chatbot-toggler"
          className="chatbot-toggler"
        >
          <span className="material-symbols-rounded">mode_comment</span>
          <span className="material-symbols-rounded">close</span>
        </button>

        <div className="chatbot-popup">
          <div className="chat-header">
            <div className="header-info">
              <ChatBotIcon />
              <h2 className="logo-text">ChatBot infoCotia</h2>
            </div>
            <button 
              onClick={() => setShowChatbot((prev) => !prev)} 
              className="material-symbols-rounded"
            >
              keyboard_arrow_down
            </button>
          </div>
          
          <div ref={chatBodyRef} className="chat-body">
            <div className="message bot-message">
              <ChatBotIcon />
              <p className="message-text">
                Olá! Sou o assistente do infoCotia. Como posso ajudar você com nossos cursos gratuitos hoje?
              </p>
            </div>

            {chatHistory.map((chat, index) => (
              <ChatMessage key={index} chat={chat} />
            ))}
          </div>
          
          <div className="chat-footer">
            <ChatForm 
              chatHistory={chatHistory} 
              setChatHistory={setChatHistory} 
              generateBotResponse={generateBotResponse}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;