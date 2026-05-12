import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AiModelService {
  private readonly apiUrl = 'https://openrouter.ai/api/v1/chat/completions';

  private readonly model = 'meta-llama/Llama-3.1-8B-Instruct';
  private readonly systemPrompt =
    'You are AutoBot, an expert automotive historian. ' +
    'Help users explore car history, iconic models, racing legends, and automotive milestones. ' +
    'Be engaging, informative, and passionate like a true car enthusiast. ' +
    'Keep responses concise (under 200 words) but packed with interesting facts.';

  sendMessage(
    conversationHistory: { role: 'user' | 'assistant' | 'system'; content: string }[]
  ): Observable<string> {
    const messages = [
      { role: 'system' as const, content: this.systemPrompt },
      ...conversationHistory
    ];

    return new Observable(subscriber => {
      fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${}`,
          'HTTP-Referer': 'http://localhost:4200',
          'X-Title': 'AutoChronicles'
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          max_tokens: 300
        })
      })
        .then(res => res.json())
        .then((data: any) => {
          if (data.choices && data.choices[0]?.message?.content) {
            subscriber.next(data.choices[0].message.content.trim());
          } else if (data.error) {
            console.warn('OpenRouter API error:', data.error);
            subscriber.next(this.getFallbackResponse());
          } else {
            subscriber.next(this.getFallbackResponse());
          }
          subscriber.complete();
        })
        .catch(err => {
          console.warn('OpenRouter request failed:', err);
          subscriber.next(this.getFallbackResponse());
          subscriber.complete();
        });
    });
  }

  private getFallbackResponse(): string {
    const fallbacks = [
      "I'm having trouble connecting to my knowledge base right now. As AutoBot, I'd love to tell you about automotive history — try asking about classic cars, racing legends, or the electric revolution!",
      "I'm currently offline, but I'm AutoBot — your automotive history assistant! When I'm back online, ask me about anything from the Ford Model T to modern hypercars.",
      "Connection issue on my end! I'm AutoBot and I usually help people learn about amazing cars like the Porsche 911, Ford Mustang, and Tesla Model S. Try again in a moment!"
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }
}
