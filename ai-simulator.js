// AI Assistant Simulator for EmmyTech Enterprise

class AIAssistant {
    constructor() {
        this.conversationHistory = [];
        this.isTyping = false;
        this.initializeElements();
        this.initializeEventListeners();
        this.loadConversationHistory();
    }

    initializeElements() {
        this.chatMessages = document.getElementById('chat-messages');
        this.chatInput = document.getElementById('chat-input');
        this.sendButton = document.getElementById('send-message');
        this.typingIndicator = document.getElementById('typing-indicator');
    }

    initializeEventListeners() {
        // Send message on button click
        this.sendButton.addEventListener('click', () => this.sendMessage());

        // Send message on Enter key
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Auto-resize textarea
        this.chatInput.addEventListener('input', () => {
            this.resizeTextarea();
        });

        // Clear chat history
        const clearChatBtn = document.querySelector('.clear-chat');
        if (clearChatBtn) {
            clearChatBtn.addEventListener('click', () => this.clearHistory());
        }
    }

    resizeTextarea() {
        this.chatInput.style.height = 'auto';
        this.chatInput.style.height = Math.min(this.chatInput.scrollHeight, 120) + 'px';
    }

    async sendMessage() {
        const message = this.chatInput.value.trim();
        
        if (!message || this.isTyping) return;

        // Add user message to chat
        this.addMessage(message, 'user');
        this.chatInput.value = '';
        this.resizeTextarea();

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate AI thinking time
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateResponse(message);
            this.addMessage(response, 'ai');
            this.saveConversationHistory();
        }, 1000 + Math.random() * 1000);
    }

    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = sender === 'user' ? 'You' : 'AI';
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        const messageText = document.createElement('div');
        messageText.className = 'ai-response';
        messageText.innerHTML = this.formatMessage(content);
        
        messageContent.appendChild(messageText);
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(messageContent);
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
        
        // Add to conversation history
        this.conversationHistory.push({
            sender,
            content,
            timestamp: new Date().toISOString()
        });
    }

    formatMessage(content) {
        // Convert line breaks to <br>
        content = content.replace(/\n/g, '<br>');
        
        // Format lists
        content = content.replace(/\* (.*?)(?=\n|$)/g, '<li>$1</li>');
        content = content.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
        
        // Format headings
        content = content.replace(/## (.*?)(?=\n|$)/g, '<h4>$1</h4>');
        content = content.replace(/### (.*?)(?=\n|$)/g, '<h5>$1</h5>');
        
        return content;
    }

    showTypingIndicator() {
        this.isTyping = true;
        this.typingIndicator.classList.add('active');
        this.sendButton.disabled = true;
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        this.isTyping = false;
        this.typingIndicator.classList.remove('active');
        this.sendButton.disabled = false;
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    generateResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        // Service-related queries
        if (lowerMessage.includes('service') || lowerMessage.includes('what do you offer')) {
            return this.getServicesResponse();
        }
        
        // Pricing queries
        if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('how much')) {
            return this.getPricingResponse();
        }
        
        // Portfolio queries
        if (lowerMessage.includes('portfolio') || lowerMessage.includes('project') || lowerMessage.includes('work')) {
            return this.getPortfolioResponse();
        }
        
        // Contact queries
        if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('phone') || lowerMessage.includes('whatsapp')) {
            return this.getContactResponse();
        }
        
        // CRM queries
        if (lowerMessage.includes('crm') || lowerMessage.includes('client') || lowerMessage.includes('management')) {
            return this.getCRMResponse();
        }
        
        // Dashboard queries
        if (lowerMessage.includes('dashboard') || lowerMessage.includes('analytics') || lowerMessage.includes('stat')) {
            return this.getDashboardResponse();
        }
        
        // AI capabilities queries
        if (lowerMessage.includes('ai') || lowerMessage.includes('assistant') || lowerMessage.includes('intelligence')) {
            return this.getAIResponse();
        }
        
        // Greetings
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            return "Hello! I'm the EmmyTech AI Assistant. How can I help you with our enterprise solutions today?";
        }
        
        // Thank you
        if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
            return "You're welcome! Is there anything else I can help you with regarding EmmyTech Enterprise services?";
        }
        
        // Default response for unknown queries
        return this.getDefaultResponse();
    }

    getServicesResponse() {
        return `## Our Enterprise Services

At EmmyTech, we offer comprehensive enterprise solutions:

### 🤖 AI Integration
- Custom AI model development and training
- Natural language processing capabilities
- Predictive analytics and machine learning
- AI-powered workflow automation

### 📊 Business Intelligence
- Real-time analytics dashboards
- Advanced data visualization
- Predictive modeling and forecasting
- Custom reporting solutions

### ⚡ Process Automation
- Workflow automation systems
- API integration services
- Custom scripting and development
- Legacy system modernization

### 🛡️ Enterprise Security
- Military-grade encryption
- Compliance and audit services
- Security infrastructure setup
- 24/7 monitoring and support

Would you like more details about any specific service?`;
    }

    getPricingResponse() {
        return `## Enterprise Pricing Plans

We offer flexible pricing to meet your business needs:

### 💎 Enterprise Suite - $2,750/month
- Unlimited AI Integrations
- 24/7 Premium Support
- Custom Development
- Advanced Analytics Dashboard
- Dedicated Account Manager
- SLA 99.9% Uptime
- Multi-region Deployment
- Security Audit & Compliance

### 🚀 Premium Plan - $1,250/month
- Up to 5 AI Integrations
- Business Hours Support
- Standard Analytics
- Custom Branding
- API Access
- SLA 99.5% Uptime
- Single Region Deployment

### 🔧 Standard Plan - $499/month
- Up to 2 AI Integrations
- Email Support
- Basic Analytics
- Standard Templates
- Limited API Access
- Shared Infrastructure

All plans include our core features with varying levels of support and customization. Would you like to discuss which plan fits your needs?`;
    }

    getPortfolioResponse() {
        return `## Our Portfolio Highlights

Here are some of our successful enterprise implementations:

### 🏢 GlobalTech AI Transformation
- Complete AI integration for enterprise workflow optimization
- 40% increase in operational efficiency
- Custom machine learning models for predictive maintenance

### 💼 Financial Analytics Platform
- Real-time business intelligence for financial services
- Advanced risk assessment algorithms
- Custom dashboard with 50+ data visualization components

### 🏭 Manufacturing Process Automation
- Streamlined production with intelligent automation
- 60% reduction in manual processes
- IoT integration for real-time monitoring

### 🏥 Healthcare Analytics Suite
- Advanced data visualization for medical research
- HIPAA-compliant security measures
- Predictive analytics for patient outcomes

You can view detailed case studies in our Portfolio section. Would you like to know more about a specific project?`;
    }

    getContactResponse() {
        return `## Contact EmmyTech Enterprise

We'd love to help transform your business! Here's how you can reach us:

### 📧 Email
akandeemmanuel017@gmail.com

### 📱 Phone/WhatsApp
+2349054580216

### 🕒 Business Hours
Monday - Friday: 9:00 AM - 6:00 PM

### 💬 Quick Contact
You can also click the "Contact Support" button to message us directly on WhatsApp with a pre-filled message about your interests.

We typically respond within 1-2 business hours. Would you like me to help you with anything specific before you contact us?`;
    }

    getCRMResponse() {
        return `## Client Management System

Our CRM capabilities include:

### 👥 Client Management
- Centralized client database
- Contact management and organization
- Client communication tracking
- Relationship management tools

### 📈 Sales Pipeline
- Opportunity tracking
- Sales forecasting
- Pipeline visualization
- Performance analytics

### 🤝 Customer Service
- Ticket management system
- Support case tracking
- Customer satisfaction metrics
- Service level agreement monitoring

### 📊 Analytics & Reporting
- Client engagement metrics
- Revenue tracking
- Performance dashboards
- Custom report generation

Our CRM integrates seamlessly with all our enterprise solutions. Would you like more details about specific CRM features?`;
    }

    getDashboardResponse() {
        return `## Enterprise Dashboard Features

Our analytics dashboard provides:

### 📈 Real-time Analytics
- Live business metrics
- Performance indicators
- Revenue tracking
- Client growth statistics

### 📊 Advanced Visualization
- Interactive charts and graphs
- Customizable widgets
- Data export capabilities
- Multi-dimensional analysis

### 🔔 Smart Notifications
- Real-time alerts
- Performance thresholds
- System status updates
- Custom notification rules

### 📱 Mobile Responsive
- Full functionality on all devices
- Touch-optimized interface
- Offline capability
- Push notifications

The dashboard is fully customizable to show the metrics that matter most to your business. Would you like to know about specific dashboard capabilities?`;
    }

    getAIResponse() {
        return `## AI Capabilities at EmmyTech

Our AI technology includes:

### 🧠 Natural Language Processing
- Advanced text analysis
- Sentiment analysis
- Language translation
- Content generation

### 🔮 Predictive Analytics
- Trend forecasting
- Pattern recognition
- Risk assessment
- Opportunity identification

### 🤖 Machine Learning
- Custom model training
- Continuous learning algorithms
- Anomaly detection
- Recommendation engines

### ⚡ Automation Intelligence
- Smart workflow automation
- Process optimization
- Decision support systems
- Intelligent routing

Our AI systems are designed to integrate seamlessly with your existing infrastructure while providing enterprise-grade security and reliability. What specific AI capabilities interest you most?`;
    }

    getDefaultResponse() {
        const defaultResponses = [
            "I understand you're asking about EmmyTech Enterprise. Could you provide more details so I can give you a more specific answer?",
            "That's an interesting question! At EmmyTech, we specialize in AI-powered enterprise solutions. Would you like to know more about our services, pricing, or portfolio?",
            "I'd be happy to help! Could you clarify your question about our enterprise solutions? You can ask me about services, pricing, portfolio, or contact information.",
            "EmmyTech Enterprise offers comprehensive business solutions powered by cutting-edge AI technology. What specific aspect would you like to learn more about?",
            "I'm here to assist with information about EmmyTech's enterprise services. Feel free to ask about our AI integration, business intelligence, process automation, or any other services!"
        ];
        
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }

    saveConversationHistory() {
        try {
            localStorage.setItem('emmytech-ai-conversation', JSON.stringify(this.conversationHistory));
        } catch (error) {
            console.warn('Could not save conversation history:', error);
        }
    }

    loadConversationHistory() {
        try {
            const saved = localStorage.getItem('emmytech-ai-conversation');
            if (saved) {
                this.conversationHistory = JSON.parse(saved);
                
                // Only load recent messages to avoid clutter
                const recentMessages = this.conversationHistory.slice(-10);
                this.conversationHistory = recentMessages;
                
                // Re-render recent messages
                recentMessages.forEach(msg => {
                    this.addMessage(msg.content, msg.sender);
                });
            }
        } catch (error) {
            console.warn('Could not load conversation history:', error);
        }
    }

    clearHistory() {
        this.conversationHistory = [];
        this.chatMessages.innerHTML = '';
        localStorage.removeItem('emmytech-ai-conversation');
        
        // Add welcome message back
        this.addMessage("Hello! I'm the EmmyTech AI Assistant. How can I help you today? You can ask me about our services, pricing, portfolio, or contact information.", 'ai');
    }
}

// Initialize AI Assistant when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.aiAssistant = new AIAssistant();
    
    // Add quick suggestion buttons
    addQuickSuggestions();
});

function addQuickSuggestions() {
    const suggestions = [
        {
            question: "What services do you offer?",
            description: "Learn about our enterprise solutions"
        },
        {
            question: "How much does it cost?",
            description: "See our pricing plans"
        },
        {
            question: "Show me your portfolio",
            description: "View our successful projects"
        },
        {
            question: "How to contact support?",
            description: "Get in touch with our team"
        }
    ];
    
    const suggestionsContainer = document.createElement('div');
    suggestionsContainer.className = 'ai-suggestions';
    
    suggestions.forEach(suggestion => {
        const card = document.createElement('div');
        card.className = 'suggestion-card';
        card.innerHTML = `
            <h4>${suggestion.question}</h4>
            <p>${suggestion.description}</p>
        `;
        
        card.addEventListener('click', () => {
            window.aiAssistant.chatInput.value = suggestion.question;
            window.aiAssistant.sendMessage();
        });
        
        suggestionsContainer.appendChild(card);
    });
    
    const chatContainer = document.querySelector('.ai-chat-container');
    if (chatContainer) {
        chatContainer.appendChild(suggestionsContainer);
    }
}

// Export for global access
window.AIAssistant = AIAssistant;