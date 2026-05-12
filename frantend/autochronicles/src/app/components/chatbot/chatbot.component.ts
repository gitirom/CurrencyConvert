import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ChatbotService, ChatMessage } from '../../core/services/chatbot.service';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [FormsModule, DatePipe],
  template: `
    <div class="chatbot-wrapper" [class.open]="isOpen">
      <button class="chat-toggle" (click)="toggle()" [title]="isOpen ? 'Close chat' : 'Ask AutoBot'">
        @if (!isOpen) {
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
          </svg>
        } @else {
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        }
      </button>

      <div class="chat-panel">
        <div class="chat-header">
          <div class="header-info">
            <span class="bot-avatar">🤖</span>
            <div>
              <h4>AutoBot</h4>
              <span class="status-dot"></span>
              <span class="status-text">Online</span>
            </div>
          </div>
          <button class="close-btn" (click)="toggle()">✕</button>
        </div>

        <div class="chat-messages" #messageContainer>
          <div class="welcome-msg">
            <p>👋 Hi! I'm <strong>AutoBot</strong>, your automotive history assistant. Ask me anything about classic cars, racing legends, or the evolution of the automobile!</p>
          </div>
          @for (msg of messages; track msg.id) {
            <div
              class="message"
              [class.user]="msg.role === 'user'"
              [class.assistant]="msg.role === 'assistant'"
            >
              <div class="msg-avatar">{{ msg.role === 'user' ? '🧑' : '🤖' }}</div>
              <div class="msg-content">
                <p>{{ msg.content }}</p>
                <span class="msg-time">{{ msg.timestamp | date:'shortTime' }}</span>
              </div>
            </div>
          }
          @if (loading) {
            <div class="message assistant">
              <div class="msg-avatar">🤖</div>
              <div class="msg-content">
                <div class="typing">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
          }
        </div>

        <div class="chat-input">
          <input
            type="text"
            [(ngModel)]="currentMessage"
            placeholder="Ask about car history..."
            (keydown.enter)="send()"
            [disabled]="loading"
          />
          <button (click)="send()" [disabled]="loading || !currentMessage.trim()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .chatbot-wrapper {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 1001;
    }
    .chat-toggle {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      border: none;
      background: #c0392b;
      color: #fff;
      cursor: pointer;
      box-shadow: 0 4px 16px rgba(192,57,43,0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .chat-toggle svg { width: 24px; height: 24px; }
    .chat-toggle:hover {
      transform: scale(1.08);
      box-shadow: 0 6px 20px rgba(192,57,43,0.5);
    }
    .chat-panel {
      position: absolute;
      bottom: 76px;
      right: 0;
      width: 380px;
      height: 520px;
      background: #fff;
      border-radius: 16px;
      box-shadow: 0 12px 40px rgba(0,0,0,0.2);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      opacity: 0;
      transform: translateY(16px) scale(0.95);
      pointer-events: none;
      transition: opacity 0.25s, transform 0.25s;
    }
    .open .chat-panel {
      opacity: 1;
      transform: translateY(0) scale(1);
      pointer-events: all;
    }
    .chat-header {
      background: #1a1a1a;
      color: #f5f0e8;
      padding: 1rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .header-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .bot-avatar { font-size: 1.5rem; }
    .chat-header h4 {
      margin: 0;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.95rem;
      font-weight: 600;
    }
    .status-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      background: #27ae60;
      border-radius: 50%;
      margin-right: 4px;
    }
    .status-text {
      font-family: 'DM Sans', sans-serif;
      font-size: 0.75rem;
      color: #9ca3af;
    }
    .close-btn {
      background: none;
      border: none;
      color: #9ca3af;
      font-size: 1.2rem;
      cursor: pointer;
      padding: 4px 8px;
    }
    .close-btn:hover { color: #f5f0e8; }
    .chat-messages {
      flex: 1;
      overflow-y: auto;
      padding: 1rem;
      background: #f8f8f8;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .welcome-msg {
      background: #fff;
      border: 1px solid #e0e0e0;
      border-radius: 12px;
      padding: 0.75rem 1rem;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.85rem;
      color: #555;
      line-height: 1.5;
    }
    .message {
      display: flex;
      gap: 0.5rem;
      align-items: flex-start;
    }
    .message.user { flex-direction: row-reverse; }
    .msg-avatar { font-size: 1.2rem; flex-shrink: 0; }
    .msg-content {
      max-width: 260px;
      padding: 0.6rem 0.9rem;
      border-radius: 12px;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.85rem;
      line-height: 1.5;
    }
    .message.assistant .msg-content {
      background: #fff;
      color: #1a1a1a;
      border: 1px solid #e0e0e0;
    }
    .message.user .msg-content {
      background: #c0392b;
      color: #fff;
    }
    .msg-content p { margin: 0; white-space: pre-wrap; }
    .msg-time {
      display: block;
      font-size: 0.7rem;
      opacity: 0.6;
      margin-top: 0.25rem;
    }
    .typing {
      display: flex;
      gap: 4px;
      padding: 0.5rem 0;
    }
    .typing span {
      width: 8px;
      height: 8px;
      background: #9ca3af;
      border-radius: 50%;
      animation: typing 1.2s infinite;
    }
    .typing span:nth-child(2) { animation-delay: 0.2s; }
    .typing span:nth-child(3) { animation-delay: 0.4s; }
    @keyframes typing {
      0%, 100% { opacity: 0.3; transform: scale(0.8); }
      50% { opacity: 1; transform: scale(1); }
    }
    .chat-input {
      display: flex;
      gap: 0.5rem;
      padding: 0.75rem;
      background: #fff;
      border-top: 1px solid #e0e0e0;
    }
    .chat-input input {
      flex: 1;
      border: 1px solid #ddd;
      border-radius: 24px;
      padding: 0.6rem 1rem;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.9rem;
      outline: none;
      transition: border-color 0.2s;
    }
    .chat-input input:focus { border-color: #c0392b; }
    .chat-input button {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: none;
      background: #c0392b;
      color: #fff;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
      flex-shrink: 0;
    }
    .chat-input button:disabled { background: #ccc; cursor: not-allowed; }
    .chat-input button svg { width: 18px; height: 18px; }
    @media (max-width: 480px) {
      .chat-panel { width: calc(100vw - 48px); height: calc(100vh - 120px); }
    }
  `]
})
export class ChatbotComponent implements OnInit {
  isOpen = false;
  currentMessage = '';
  messages: ChatMessage[] = [];
  loading = false;

  @ViewChild('messageContainer') private messagesContainer!: ElementRef;

  constructor(private chatbotService: ChatbotService) {}

  ngOnInit() {
    this.chatbotService.getHistory().subscribe(msgs => {
      this.messages = msgs;
    });
  }

  toggle(): void {
    this.isOpen = !this.isOpen;
  }

  send(): void {
    const msg = this.currentMessage.trim();
    if (!msg || this.loading) return;
    this.currentMessage = '';
    this.loading = true;

    this.chatbotService.sendMessage(msg).subscribe({
      next: (response) => {
        this.messages = [...this.messages, response];
        this.loading = false;
        setTimeout(() => this.scrollToBottom(), 50);
      },
      error: () => { this.loading = false; }
    });
  }

  private scrollToBottom(): void {
    if (this.messagesContainer) {
      const el = this.messagesContainer.nativeElement;
      el.scrollTop = el.scrollHeight;
    }
  }
}
