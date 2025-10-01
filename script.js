document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const chatContainer = document.getElementById('chatContainer');
    const userInput = document.getElementById('userInput');
    const sendButton = document.getElementById('sendButton');
    const typingIndicator = document.getElementById('typingIndicator');
    const webDevBtn = document.getElementById('webDevBtn');
    const aiTechBtn = document.getElementById('aiTechBtn');
    const digitalMarketingBtn = document.getElementById('digitalMarketingBtn');
    
    // Conversation state
    let conversationHistory = [];
    let currentTopic = null;
    
    // Advanced AI responses with conversation memory
    const conversationFlows = {
        "default": {
            greeting: "Hello! I'm Aura, your expert AI assistant specializing in Web Development, AI Technology, and Digital Marketing. I can help you with technical questions, strategy planning, and implementation guidance. What would you like to explore today?",
            fallback: "I'm not sure I understand. Could you rephrase your question or ask about Web Development, AI Technology, or Digital Marketing?"
        },
        "web-development": {
            "frameworks": {
                response: "Modern web development frameworks help build responsive, scalable applications efficiently. The main categories are:",
                details: [
                    "Frontend: React, Vue, Angular - for user interfaces",
                    "Backend: Node.js, Django, Laravel - for server logic",
                    "Full-stack: Next.js, Nuxt.js - combining frontend and backend",
                    "Mobile: React Native, Flutter - for cross-platform apps"
                ],
                followUp: "Which framework are you most interested in learning about?",
                quickReplies: [
                    "Compare React and Vue",
                    "What is Node.js used for?",
                    "Pros and cons of Angular"
                ],
                topic: "web-dev"
            },
            "responsive design": {
                response: "Responsive web design ensures your website looks great on all devices. Key principles include:",
                details: [
                    "Fluid grids - using percentages instead of fixed pixels",
                    "Flexible images - scaling with container size",
                    "Media queries - adapting styles based on screen size",
                    "Mobile-first approach - designing for mobile then enhancing for larger screens"
                ],
                followUp: "Would you like to know about specific CSS frameworks or implementation techniques?",
                quickReplies: [
                    "Explain CSS Grid",
                    "What is Bootstrap?",
                    "Mobile-first examples"
                ],
                topic: "web-dev"
            },
            "progressive web apps": {
                response: "Progressive Web Apps (PWAs) combine the best of web and mobile apps. Key features include:",
                details: [
                    "Offline functionality - service workers cache content",
                    "App-like experience - full-screen, no browser UI",
                    "Push notifications - engaging users with updates",
                    "Fast loading - optimized performance and caching"
                ],
                followUp: "Interested in building a PWA or learning about specific PWA technologies?",
                quickReplies: [
                    "How to create a service worker",
                    "PWA vs native apps",
                    "Tools for PWA development"
                ],
                topic: "web-dev"
            },
            "api development": {
                response: "API development is crucial for modern web applications. REST and GraphQL are the most common approaches:",
                details: [
                    "REST APIs - Standard HTTP methods, stateless, resource-based",
                    "GraphQL - Query language, single endpoint, client-defined responses",
                    "Authentication - JWT, OAuth, API keys for security",
                    "Documentation - Swagger/OpenAPI for API specifications"
                ],
                followUp: "Would you like to learn about API best practices or specific implementation examples?",
                quickReplies: [
                    "REST API best practices",
                    "GraphQL vs REST comparison",
                    "API security measures"
                ],
                topic: "web-dev"
            }
        },
        "ai-technology": {
            "machine learning": {
                response: "Machine Learning is a subset of AI that enables systems to learn from data without explicit programming. Main approaches include:",
                details: [
                    "Supervised Learning - Training with labeled data (classification, regression)",
                    "Unsupervised Learning - Finding patterns in unlabeled data (clustering)",
                    "Reinforcement Learning - Learning through trial and error with rewards",
                    "Deep Learning - Using neural networks with multiple layers"
                ],
                followUp: "Which machine learning application interests you most?",
                quickReplies: [
                    "AI in digital marketing",
                    "Natural language processing",
                    "Computer vision applications"
                ],
                topic: "ai-tech"
            },
            "ai in marketing": {
                response: "AI is revolutionizing digital marketing through automation and personalization. Key applications include:",
                details: [
                    "Content generation - Creating blog posts, social media content",
                    "Customer segmentation - Identifying target audiences automatically",
                    "Predictive analytics - Forecasting trends and customer behavior",
                    "Chatbots - 24/7 customer service and lead qualification"
                ],
                followUp: "Would you like to explore specific AI marketing tools or implementation strategies?",
                quickReplies: [
                    "Best AI marketing tools",
                    "Implementing chatbots",
                    "AI for email marketing"
                ],
                topic: "ai-tech"
            },
            "natural language processing": {
                response: "Natural Language Processing (NLP) enables computers to understand, interpret, and generate human language. Applications include:",
                details: [
                    "Sentiment analysis - Determining emotional tone in text",
                    "Chatbots and virtual assistants - Conversational interfaces",
                    "Text classification - Categorizing content automatically",
                    "Language translation - Converting between languages"
                ],
                followUp: "Interested in NLP implementation or specific use cases?",
                quickReplies: [
                    "How chatbots understand language",
                    "NLP for content analysis",
                    "Tools for text classification"
                ],
                topic: "ai-tech"
            },
            "computer vision": {
                response: "Computer vision enables machines to interpret and understand visual information from the world. Key applications include:",
                details: [
                    "Image recognition - Identifying objects, people, scenes in images",
                    "Object detection - Locating and classifying multiple objects",
                    "Facial recognition - Identifying or verifying individuals",
                    "Medical imaging - Analyzing X-rays, MRIs, CT scans"
                ],
                followUp: "Would you like to learn about computer vision frameworks or real-world applications?",
                quickReplies: [
                    "OpenCV tutorials",
                    "Computer vision in healthcare",
                    "Real-time object detection"
                ],
                topic: "ai-tech"
            }
        },
        "digital-marketing": {
            "seo": {
                response: "Search Engine Optimization (SEO) improves website visibility in search results. It consists of three main components:",
                details: [
                    "Technical SEO - Site speed, mobile-friendliness, site structure",
                    "On-page SEO - Content quality, keyword optimization, meta tags",
                    "Off-page SEO - Backlinks, social signals, online reputation",
                    "Local SEO - Optimizing for local search results"
                ],
                followUp: "Which aspect of SEO would you like to dive deeper into?",
                quickReplies: [
                    "Keyword research techniques",
                    "Technical SEO checklist",
                    "Building quality backlinks"
                ],
                topic: "digital-marketing"
            },
            "content marketing": {
                response: "Content marketing focuses on creating valuable content to attract and retain customers. Key strategies include:",
                details: [
                    "Blog posts and articles - Educating and engaging your audience",
                    "Video content - Demonstrations, tutorials, and storytelling",
                    "Social media content - Building community and brand awareness",
                    "Email newsletters - Nurturing leads and maintaining engagement"
                ],
                followUp: "Would you like to explore content creation or distribution strategies?",
                quickReplies: [
                    "Creating a content calendar",
                    "Video marketing strategies",
                    "Measuring content performance"
                ],
                topic: "digital-marketing"
            },
            "social media marketing": {
                response: "Social media marketing leverages platforms to connect with audiences and promote brands. Key considerations include:",
                details: [
                    "Platform selection - Choosing the right channels for your audience",
                    "Content strategy - Balancing promotional and value-added content",
                    "Engagement tactics - Responding to comments and messages",
                    "Advertising options - Targeted ads and boosted posts"
                ],
                followUp: "Interested in organic strategies or paid advertising on social media?",
                quickReplies: [
                    "Best times to post on social media",
                    "Creating effective social ads",
                    "Social media analytics"
                ],
                topic: "digital-marketing"
            },
            "email marketing": {
                response: "Email marketing remains one of the most effective digital marketing channels. Key elements include:",
                details: [
                    "List building - Growing your subscriber base ethically",
                    "Segmentation - Targeting specific audience groups",
                    "Automation - Welcome series, abandoned cart emails",
                    "Analytics - Open rates, click-through rates, conversions"
                ],
                followUp: "Would you like to learn about email marketing tools or campaign strategies?",
                quickReplies: [
                    "Email automation workflows",
                    "A/B testing strategies",
                    "Improving email deliverability"
                ],
                topic: "digital-marketing"
            }
        }
    };
    
    // Initialize chatbot
    function initChatbot() {
        // Add welcome message if no messages exist
        if (chatContainer.children.length <= 1) {
            addMessage(conversationFlows.default.greeting, false, {
                isWelcome: true,
                quickReplies: [
                    "Explain modern web development frameworks",
                    "Tell me about AI in digital marketing",
                    "What is SEO and how does it work?",
                    "Compare React and Vue frameworks"
                ]
            });
        }
        
        // Set up event listeners
        setupEventListeners();
    }
    
    // Set up all event listeners
    function setupEventListeners() {
        // Send message on button click
        sendButton.addEventListener('click', sendMessage);
        
        // Send message on Enter key
        userInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
        
        // Topic buttons
        webDevBtn.addEventListener('click', function() {
            userInput.value = "Tell me about web development trends";
            sendMessage();
        });
        
        aiTechBtn.addEventListener('click', function() {
            userInput.value = "What are the latest AI technologies?";
            sendMessage();
        });
        
        digitalMarketingBtn.addEventListener('click', function() {
            userInput.value = "Explain digital marketing strategies";
            sendMessage();
        });
        
        // Suggestion chips
        document.addEventListener('click', function(e) {
            if (e.target.closest('.chip')) {
                const chip = e.target.closest('.chip');
                const message = chip.getAttribute('data-msg');
                userInput.value = message;
                sendMessage();
            }
        });
        
        // Input focus effects
        userInput.addEventListener('focus', function() {
            this.parentElement.parentElement.style.borderColor = 'var(--primary)';
            this.parentElement.parentElement.style.boxShadow = '0 0 0 2px rgba(230, 57, 70, 0.2)';
        });
        
        userInput.addEventListener('blur', function() {
            this.parentElement.parentElement.style.borderColor = 'var(--border-color)';
            this.parentElement.parentElement.style.boxShadow = 'none';
        });
    }
    
    // Send user message
    function sendMessage() {
        const message = userInput.value.trim();
        if (!message) return;
        
        // Add user message to chat
        addMessage(message, true);
        
        // Clear input
        userInput.value = '';
        
        // Show typing indicator
        showTypingIndicator();
        
        // Process message and generate response
        setTimeout(() => {
            hideTypingIndicator();
            processUserMessage(message);
        }, 1500 + Math.random() * 1000);
    }
    
    // Add message to chat
    function addMessage(content, isUser, options = {}) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message-bubble ${isUser ? 'user-message' : 'bot-message'} ${options.isWelcome ? 'welcome-message' : ''}`;
        
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        if (isUser) {
            messageDiv.innerHTML = `
                <div class="message-header">
                    <div class="avatar">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="sender-info">
                        <span class="sender-name">You</span>
                        <span class="message-time">${timeString}</span>
                    </div>
                </div>
                <div class="message-content">
                    <p>${content}</p>
                </div>
            `;
            
            // Add to conversation history
            conversationHistory.push({ role: 'user', content: content, timestamp: now });
        } else {
            let quickRepliesHTML = '';
            if (options.quickReplies && options.quickReplies.length > 0) {
                quickRepliesHTML = `
                    <div class="suggestion-chips">
                        ${options.quickReplies.map(reply => {
                            let chipClass = '';
                            if (options.topic === 'web-dev') chipClass = 'web-dev';
                            if (options.topic === 'ai-tech') chipClass = 'ai-tech';
                            if (options.topic === 'digital-marketing') chipClass = 'digital-marketing';
                            return `<div class="chip ${chipClass}" data-msg="${reply}">${reply}</div>`;
                        }).join('')}
                    </div>
                `;
            }
            
            let detailsHTML = '';
            if (options.details && options.details.length > 0) {
                detailsHTML = `
                    <ul style="margin-top: 12px; padding-left: 20px;">
                        ${options.details.map(detail => `<li style="margin-bottom: 8px;">${detail}</li>`).join('')}
                    </ul>
                `;
            }
            
            let followUpHTML = '';
            if (options.followUp) {
                followUpHTML = `<p style="margin-top: 12px; font-style: italic;">${options.followUp}</p>`;
            }
            
            messageDiv.innerHTML = `
                <div class="message-header">
                    <div class="avatar">
                        <i class="fas fa-sparkles"></i>
                    </div>
                    <div class="sender-info">
                        <span class="sender-name">Aura AI</span>
                        <span class="message-time">${timeString}</span>
                    </div>
                </div>
                <div class="message-content">
                    <p>${content}</p>
                    ${detailsHTML}
                    ${followUpHTML}
                </div>
                ${quickRepliesHTML}
            `;
            
            // Add to conversation history
            conversationHistory.push({ 
                role: 'assistant', 
                content: content, 
                details: options.details,
                followUp: options.followUp,
                topic: options.topic,
                timestamp: now 
            });
        }
        
        chatContainer.appendChild(messageDiv);
        scrollToBottom();
        
        // Add animation
        messageDiv.style.animation = 'none';
        setTimeout(() => {
            messageDiv.style.animation = '';
        }, 10);
    }
    
    // Process user message and generate response
    function processUserMessage(message) {
        const lowerMessage = message.toLowerCase();
        let response = null;
        let topic = currentTopic;
        
        // Check for topic-specific queries
        if (lowerMessage.includes('web') || lowerMessage.includes('development') || 
            lowerMessage.includes('frontend') || lowerMessage.includes('backend') || 
            lowerMessage.includes('framework') || lowerMessage.includes('react') || 
            lowerMessage.includes('vue') || lowerMessage.includes('angular') ||
            lowerMessage.includes('api') || lowerMessage.includes('pwa')) {
            
            topic = 'web-development';
            
            if (lowerMessage.includes('framework') || lowerMessage.includes('react') || 
                lowerMessage.includes('vue') || lowerMessage.includes('angular')) {
                response = conversationFlows['web-development']['frameworks'];
            } else if (lowerMessage.includes('responsive') || lowerMessage.includes('mobile')) {
                response = conversationFlows['web-development']['responsive design'];
            } else if (lowerMessage.includes('pwa') || lowerMessage.includes('progressive')) {
                response = conversationFlows['web-development']['progressive web apps'];
            } else if (lowerMessage.includes('api')) {
                response = conversationFlows['web-development']['api development'];
            } else {
                response = conversationFlows['web-development']['frameworks'];
            }
            
        } else if (lowerMessage.includes('ai') || lowerMessage.includes('artificial') || 
                  lowerMessage.includes('machine learning') || lowerMessage.includes('neural') || 
                  lowerMessage.includes('nlp') || lowerMessage.includes('chatbot') ||
                  lowerMessage.includes('computer vision')) {
            
            topic = 'ai-technology';
            
            if (lowerMessage.includes('machine learning') || lowerMessage.includes('neural')) {
                response = conversationFlows['ai-technology']['machine learning'];
            } else if (lowerMessage.includes('marketing') || lowerMessage.includes('content generation')) {
                response = conversationFlows['ai-technology']['ai in marketing'];
            } else if (lowerMessage.includes('nlp') || lowerMessage.includes('natural language')) {
                response = conversationFlows['ai-technology']['natural language processing'];
            } else if (lowerMessage.includes('computer vision') || lowerMessage.includes('image recognition')) {
                response = conversationFlows['ai-technology']['computer vision'];
            } else {
                response = conversationFlows['ai-technology']['machine learning'];
            }
            
        } else if (lowerMessage.includes('marketing') || lowerMessage.includes('seo') || 
                  lowerMessage.includes('social media') || lowerMessage.includes('content marketing') || 
                  lowerMessage.includes('advertising') || lowerMessage.includes('email marketing') ||
                  lowerMessage.includes('ppc')) {
            
            topic = 'digital-marketing';
            
            if (lowerMessage.includes('seo') || lowerMessage.includes('search')) {
                response = conversationFlows['digital-marketing']['seo'];
            } else if (lowerMessage.includes('content') || lowerMessage.includes('blog')) {
                response = conversationFlows['digital-marketing']['content marketing'];
            } else if (lowerMessage.includes('social') || lowerMessage.includes('facebook') || 
                      lowerMessage.includes('instagram') || lowerMessage.includes('twitter')) {
                response = conversationFlows['digital-marketing']['social media marketing'];
            } else if (lowerMessage.includes('email')) {
                response = conversationFlows['digital-marketing']['email marketing'];
            } else {
                response = conversationFlows['digital-marketing']['seo'];
            }
            
        } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            response = {
                response: "Hello again! How can I assist you with Web Development, AI Technology, or Digital Marketing today?",
                quickReplies: [
                    "Explain modern web development frameworks",
                    "Tell me about AI in digital marketing",
                    "What is SEO and how does it work?"
                ]
            };
        } else {
            // Check if we're in a current topic with follow-up questions
            if (currentTopic && conversationHistory.length > 0) {
                const lastResponse = conversationHistory[conversationHistory.length - 1];
                if (lastResponse.role === 'assistant' && lastResponse.followUp) {
                    // This is likely a follow-up to the previous question
                    response = generateFollowUpResponse(message, lastResponse);
                }
            }
            
            // If no specific response found, use fallback
            if (!response) {
                response = {
                    response: conversationFlows.default.fallback,
                    quickReplies: [
                        "Explain modern web development frameworks",
                        "Tell me about AI in digital marketing",
                        "What is SEO and how does it work?",
                        "Compare React and Vue frameworks"
                    ]
                };
            }
        }
        
        // Update current topic
        currentTopic = topic;
        
        // Add bot response
        addMessage(response.response, false, {
            details: response.details,
            followUp: response.followUp,
            quickReplies: response.quickReplies,
            topic: response.topic
        });
    }
    
    // Generate follow-up response based on previous context
    function generateFollowUpResponse(message, lastResponse) {
        const lowerMessage = message.toLowerCase();
        
        if (lastResponse.content.includes('web development frameworks')) {
            if (lowerMessage.includes('react') || lowerMessage.includes('vue')) {
                return {
                    response: "React and Vue are both excellent frontend frameworks with different strengths:",
                    details: [
                        "React: Larger ecosystem, more jobs, steep learning curve",
                        "Vue: Gentler learning curve, more flexible, smaller ecosystem",
                        "Performance: Both are fast with virtual DOM implementation",
                        "Popularity: React has more market share, Vue is growing rapidly"
                    ],
                    followUp: "Would you like to know about specific implementation examples or which to choose for your project?",
                    quickReplies: [
                        "When to choose React over Vue",
                        "Vue implementation examples",
                        "Learning resources for React"
                    ],
                    topic: "web-dev"
                };
            }
        }
        
        if (lastResponse.content.includes('SEO')) {
            if (lowerMessage.includes('keyword') || lowerMessage.includes('research')) {
                return {
                    response: "Keyword research is fundamental to SEO success. Effective strategies include:",
                    details: [
                        "Identify seed keywords - Broad terms related to your business",
                        "Use tools like Google Keyword Planner, Ahrefs, or SEMrush",
                        "Analyze search intent - Informational, commercial, or transactional",
                        "Long-tail keywords - More specific, less competitive phrases"
                    ],
                    followUp: "Would you like to learn about keyword tracking or competitor analysis?",
                    quickReplies: [
                        "Tools for keyword research",
                        "Analyzing competitor keywords",
                        "Tracking keyword rankings"
                    ],
                    topic: "digital-marketing"
                };
            }
        }
        
        if (lastResponse.content.includes('machine learning')) {
            if (lowerMessage.includes('supervised') || lowerMessage.includes('unsupervised')) {
                return {
                    response: "Supervised and unsupervised learning serve different purposes:",
                    details: [
                        "Supervised Learning: Uses labeled data, predicts outcomes (classification, regression)",
                        "Unsupervised Learning: Finds patterns in unlabeled data (clustering, association)",
                        "Semi-supervised: Combines both approaches with limited labeled data",
                        "Reinforcement: Learns through trial and error with reward system"
                    ],
                    followUp: "Would you like examples of each type or guidance on when to use them?",
                    quickReplies: [
                        "Supervised learning examples",
                        "Unsupervised learning use cases",
                        "Choosing the right approach"
                    ],
                    topic: "ai-tech"
                };
            }
        }
        
        // Default follow-up response
        return {
            response: "I see you're following up on our previous discussion. Could you be more specific about what aspect you'd like me to elaborate on?",
            quickReplies: [
                "Explain that in more detail",
                "Give me practical examples",
                "What are the implementation steps?"
            ]
        };
    }
    
    // Show typing indicator
    function showTypingIndicator() {
        typingIndicator.classList.remove('hidden');
        scrollToBottom();
    }
    
    // Hide typing indicator
    function hideTypingIndicator() {
        typingIndicator.classList.add('hidden');
    }
    
    // Scroll chat to bottom
    function scrollToBottom() {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
    
    // Initialize the chatbot
    initChatbot();
});