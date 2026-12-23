import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [formData, setFormData] = useState({
    senderEmail: '',
    subject: '',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('michaelangeloangeles0@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSend = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatusMessage(null);

    try {
      const response = await fetch('https://formsubmit.co/ajax/michaelangeloangeles0@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `Portfolio Contact: ${formData.subject}`,
          from_email: formData.senderEmail,
          subject: formData.subject,
          message: formData.message,
          _captcha: 'false'
        })
      });

      if (response.ok) {
        setStatusMessage({ type: 'success', text: '✓ Message sent successfully!' });
        setFormData({ senderEmail: '', subject: '', message: '' });
        setTimeout(() => {
          setIsComposeOpen(false);
          setStatusMessage(null);
        }, 2200);
      } else {
        throw new Error('Failed to send');
      }
    } catch (err) {
      setStatusMessage({ type: 'error', text: 'Could not send message. Please try again.' });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header-block">
          <div className="section-eyebrow">04 / Contact</div>
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-subtitle">
            I'm currently open to new opportunities, collaborations, and discussions. Feel free to reach out anytime.
          </p>
        </div>
        
        <div className="contact-content glass-panel">
          <h3 className="contact-heading">Start a Conversation</h3>
          <p className="contact-desc">
            Whether you want to discuss a full-stack project, discuss an opportunity, or just say hello, my inbox is open!
          </p>
          
          <div className="contact-info">
            <div className="email-pill-group">
              <a href="mailto:michaelangeloangeles0@gmail.com" className="info-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <span>michaelangeloangeles0@gmail.com</span>
              </a>
              <button
                type="button"
                className="copy-email-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
              >
                {copiedEmail ? 'Copied!' : 'Copy'}
              </button>
              <span className="sr-only" aria-live="polite">
                {copiedEmail ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
            
            <div className="info-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <span>0997-792-4534</span>
            </div>
          </div>
          
          <button 
            onClick={() => {
              setIsComposeOpen(true);
              setStatusMessage(null);
            }} 
            className="btn btn-primary contact-btn"
          >
            <span>Send Message</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
          
          <div className="social-links">
            <a 
              href="https://github.com/Chun-taro" 
              target="_blank" 
              rel="noreferrer" 
              title="GitHub Profile"
              aria-label="Visit Michael Angelo's GitHub Profile"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>
            <a 
              href="https://www.facebook.com/michael.angelo.angeles.831933" 
              target="_blank" 
              rel="noreferrer" 
              title="Facebook Profile"
              aria-label="Visit Michael Angelo's Facebook Profile"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Gmail-style Compose Modal */}
      {isComposeOpen && (
        <div className="gmail-modal-overlay">
          <div className="gmail-compose-window">
            <div className="gmail-header">
              <span>New Message</span>
              <div className="header-actions">
                <button 
                  className="header-btn" 
                  onClick={() => setIsComposeOpen(false)}
                  aria-label="Close message compose window"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>
            </div>
            
            <form onSubmit={handleSend} className="gmail-body">
              <div className="gmail-input-group">
                <span className="input-label">To</span>
                <input type="text" value="michaelangeloangeles0@gmail.com" readOnly />
              </div>
              <div className="gmail-input-group">
                <span className="input-label">From</span>
                <input 
                  type="email" 
                  name="senderEmail"
                  placeholder="Your Email Address" 
                  value={formData.senderEmail}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="gmail-input-group">
                <input 
                  type="text" 
                  name="subject"
                  placeholder="Subject" 
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="gmail-message-area">
                <textarea 
                  name="message"
                  placeholder="Type your message here..."
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {statusMessage && (
                <div className={`gmail-status-banner ${statusMessage.type}`}>
                  {statusMessage.text}
                </div>
              )}
              
              <div className="gmail-footer">
                <button type="submit" className="gmail-send-btn" disabled={isSending}>
                  {isSending ? 'Sending...' : 'Send'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;
