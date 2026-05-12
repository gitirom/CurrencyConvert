import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AiModelService } from './ai_model.service';

export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

@Injectable({ providedIn: 'root' })
export class ChatbotService {
  private conversationHistory: ChatMessage[] = [];
  private aiModel = new AiModelService();

  sendMessage(message: string): Observable<ChatMessage> {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      content: message,
      role: 'user',
      timestamp: new Date()
    };
    this.conversationHistory.push(userMsg);

    // Build conversation history for the API
    const apiHistory = this.conversationHistory.map(m => ({
      role: m.role,
      content: m.content
    }));

    return new Observable(subscriber => {
      this.aiModel.sendMessage(apiHistory).subscribe({
        next: (content) => {
          const assistantMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            content,
            role: 'assistant',
            timestamp: new Date()
          };
          this.conversationHistory.push(assistantMsg);
          subscriber.next(assistantMsg);
          subscriber.complete();
        },
        error: () => {
          const fallbackMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            content: "I'm currently offline, but I'm AutoBot — your automotive history assistant! When I'm back online, ask me about anything from the Ford Model T to modern hypercars.",
            role: 'assistant',
            timestamp: new Date()
          };
          this.conversationHistory.push(fallbackMsg);
          subscriber.next(fallbackMsg);
          subscriber.complete();
        }
      });
    });
  }

  getHistory(): Observable<ChatMessage[]> {
    return of([...this.conversationHistory]);
  }

  clearHistory(): void {
    this.conversationHistory = [];
  }
}
